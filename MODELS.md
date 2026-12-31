# How Hyperion RF Planner predicts coverage

A strong signal at the handset answers only half the question. For each map cell, Hyperion checks that the strongest downlink reaches the receiver, the receiver can transmit back to that sector, and the link lies within the permitted timing and equipment range. The planner repeats both signal checks with building entry loss to estimate indoor coverage.

A project can hold up to eight networks. Each network represents one carrier on one technology. Add a mast as a site and add the sectors that share its coordinates. Assign each sector to a network and set its azimuth, beamwidth and power. Networks share the propagation model, calculation grid and receiver height. An outdoor receiver preset can apply different antenna gains on different networks.

[Read the map](#coverage-views) | [Choose a propagation model](#propagation-options) | [Interpret population estimates](#people-covered) | [Check field readings](#field-comparisons) | [Run the tests](#reproducing-the-numeric-checks)

## Technologies and bands

Each network takes a band from 3GPP operating band tables or a custom carrier. A band sets the duplexing. An FDD band pairs each downlink channel with an uplink channel at the band's fixed duplex spacing. A TDD band uses one channel in both directions. GSM and UMTS are FDD only. [3GPP TS 45.005](https://www.etsi.org/deliver/etsi_ts/145000_145099/145005/), [TS 25.101](https://www.etsi.org/deliver/etsi_ts/125100_125199/125101/), [TS 36.101 Table 5.5-1](https://www.etsi.org/deliver/etsi_ts/136100_136199/136101/), [TS 38.101-1 Table 5.2-1](https://www.etsi.org/deliver/etsi_ts/138100_138199/13810101/)

| Technology | Measured signal | Channel | Default threshold | Default phone |
| --- | --- | --- | --- | --- |
| 2G GSM | RxLev of the BCCH carrier | 200 kHz | −100 dBm | 33 dBm, 30 dBm at 1800 and 1900 MHz |
| 3G UMTS | CPICH RSCP | 5 MHz, 3.84 Mcps | −105 dBm | 24 dBm |
| 4G LTE | RSRP per resource element | 1.4 to 20 MHz | −110 dBm | 23 dBm |
| 5G NR | SS-RSRP per resource element | 5 to 100 MHz in FR1, 50 to 400 MHz in FR2, subject to subcarrier spacing | −110 dBm | 23 dBm |

Projects saved before multi-technology support held one LTE carrier. When opened, that carrier becomes a 4G LTE network, and every sector joins it. The planner infers a band from the channel. For example, Band 28 uses a paired FDD uplink and Band 40 uses TDD. A carrier outside the listed bands keeps one frequency in both directions.

## Link budget

For radios rated by port, enter conducted power in dBm **per antenna port**, antenna peak gain in dBi and feeder loss in dB. For example, a radio delivering 40 W total split equally across four ports delivers 10 W or 40 dBm per port. LTE channel bandwidths of 1.4, 3, 5, 10, 15 and 20 MHz correspond to 6, 15, 25, 50, 75 and 100 resource blocks of 12 subcarriers at 15 kHz. NR resource blocks follow the subcarrier spacing, for example 273 blocks of 12 subcarriers at 30 kHz in 100 MHz. [3GPP TS 36.104, Table 5.6-1](https://www.etsi.org/deliver/etsi_ts/136100_136199/136104/18.06.00_60/ts_136104v180600p.pdf#page=27), [3GPP TS 36.211, Table 6.2.3-1](https://www.etsi.org/deliver/etsi_ts/136200_136299/136211/16.02.00_60/ts_136211v160200p.pdf#page=103), [3GPP TS 38.104, Table 5.3.2-1](https://www.etsi.org/deliver/etsi_ts/138100_138199/138104/)

```text
P_reference (configured) = reference power entered for the sector
P_reference (GSM)        = P_port                               (the BCCH carrier)
P_reference (UMTS)       = P_port + CPICH share                 (−10 dB by default)
P_reference (LTE, NR)    = P_port − 10 log10(12 × resource blocks)
Signal = P_reference + antenna peak gain − feeder loss − pattern attenuation
         − propagation loss + receiver gain − additional loss − planning fade margin
```

Where known, enter the UMTS CPICH power in dBm or the LTE reference signal or NR SS block power in dBm per resource element (EPRE) at the radio output. The LTE broadcast field `referenceSignalPower` uses −60 to +50 dBm. An explicit value directly supplies the transmit reference power, including 0 dBm. Leave it blank to derive reference power from channel power and occupied bandwidth with a zero offset. [3GPP TS 36.331, PDSCH-ConfigCommon](https://www.etsi.org/deliver/etsi_ts/136300_136399/136331/10.22.00_60/ts_136331v102200p.pdf#page=177)

For an FR2 array rated by dual-polarised peak EIRP, enter the combined horizontal and vertical value. Hyperion assumes equal power on each polarisation, subtracts 3.01 dB and divides the power across the subcarriers. An explicit SS block EIRP per resource element on one polarisation overrides this estimate. The planner removes the peak gain from this EIRP before applying gain in the common path calculation.

The planner applies feeder loss and antenna gain once. A +3 dB increase in reference power raises the estimated signal by 3 dB on the same path. The calculation represents one reference port and excludes MIMO combining, scheduling, interference and throughput. [3GPP TS 36.214, section 5.1.1](https://www.etsi.org/deliver/etsi_ts/136200_136299/136214/14.03.00_60/ts_136214v140300p.pdf#page=10)

Antenna azimuth runs clockwise from true north. Positive tilt points down. Electrical tilt adds to mechanical tilt. Each cut contributes 12 × (off-axis angle / full half-power beamwidth)² dB. The vertical loss is capped at 30 dB. The combined cap uses the antenna's front-to-back ratio, defaulting to 30 dB. For dual-polarised EIRP arrays the model applies the full front-to-back loss outside the scan envelope. A horizontal width of 360° or vertical width of 180° disables that cut. This approximation uses the chosen widths and peak gain. A measured antenna pattern can have different sidelobes and nulls. [3GPP TR 38.901, Table 7.3-1](https://www.etsi.org/deliver/etsi_TR/138900_138999/138901/14.00.00_60/tr_138901v140000p.pdf#page=23)

## Phone uplink check

A downlink map can show coverage where a phone hears the cell but its far weaker transmitter cannot reach the base station. Every prediction therefore checks the uplink. The handset's signal crosses the same path, antennas, feeder, receiver gain, additional loss and planning fade margin as the reference signal, in the opposite direction. On an FDD carrier the uplink crosses that path at its own frequency, so the planner adds the free-space change in loss, 20 log10(f_uplink / f_downlink) dB. A TDD carrier uses the same frequency in both directions. The check compares the power the base station receives from the handset with the base station's sensitivity over the handset's allocation.

```text
Uplink sensitivity = −174 dBm/Hz + 10 log10(noise bandwidth) + noise figure + required SINR + interference margin
Uplink margin      = phone power + (signal − P_reference) − 20 log10(f_uplink / f_downlink) − uplink sensitivity
Uplink limit       = P_reference + uplink sensitivity − phone power + 20 log10(f_uplink / f_downlink)
```

| Technology | Noise bandwidth | Required quality | Default sensitivity |
| --- | --- | --- | --- |
| 2G GSM | 200 kHz | C/N 8 dB, 3 dB noise figure, 1 dB margin | −109.0 dBm |
| 3G UMTS | 3.84 MHz | Eb/No 5 dB at 12.2 kbps less 25.0 dB processing gain, 3 dB noise figure, 3 dB noise rise | −122.1 dBm |
| 4G LTE | 2 resource blocks × 180 kHz | SINR −1 dB, 3 dB noise figure, 1 dB margin | −115.4 dBm |
| 5G NR | 2 resource blocks × 12 × subcarrier spacing | SINR −1 dB, 3 dB noise figure, 1 dB margin | −112.4 dBm at 30 kHz |

The uplink limit is the planned signal level at which the margin reaches zero. Each resource block spans 12 subcarriers. (3GPP TS 36.101, Table 6.2.2-1, [3GPP TS 36.211, section 5.2.3](https://www.etsi.org/deliver/etsi_ts/136200_136299/136211/16.02.00_60/ts_136211v160200p.pdf))

Hyperion counts a cell as served when it meets the downlink threshold, its strongest sector also receives the handset with a margin of 0 dB or more, and the sector lies within the cell range. A cell that meets the downlink threshold but fails the return link or range check is **downlink only**. It appears grey in the service view. Both directions share every gain and loss, so each sector's uplink limit is a fixed planned level, independent of the path. Each extra decibel of reference power raises the limit by one decibel. For example, with the same frequency in each direction and the default handset settings, 60 W per port on a 3 MHz LTE carrier gives 25.2 dBm per resource element and an uplink limit of −113.2 dBm. 10 W per port on 20 MHz gives 9.2 dBm and a limit of −129.2 dBm. Each network's panel states the limit for its current sectors.

The check applies to the sector with the strongest downlink, as a simplifying assumption. A handset in the field may select another sector. The calculation excludes uplink power control limits, interference from neighbouring cells, TTI bundling and tower-mounted amplifiers. Represent these with the SINR, noise figure and interference margin. Projects saved with the check switched off now include it.

## Cell range

A phone advances its uplink timing to arrive aligned at the base station. Beyond the timing advance or TDD guard period limit, Hyperion marks an otherwise strong link as downlink only.

| Technology | Limit | Range |
| --- | --- | --- |
| 2G GSM | 63 bit periods of 48/13 µs timing advance (3GPP TS 45.010) | 34.9 km |
| 4G LTE | N_TA up to 20,512 Ts (3GPP TS 36.213, section 4.2.3) | 100.1 km |
| 4G LTE TDD | Guard period less the 624 Ts N_TA offset (3GPP TS 36.211, Table 4.2-1 and section 8.1) | 18.3 km at special subframe 7, 93.3 km at 5 |
| 5G NR | T_A up to 3,846 steps of 16 × 64 Tc / 2^μ (3GPP TS 38.213, section 4.2) | 300.3 km at 15 kHz, 150.1 km at 30 kHz |
| 5G NR TDD | Guard symbols less the N_TA offset of 25,600 Tc in FR1 or 13,792 Tc in FR2 (3GPP TS 38.133, Table 7.1.2-2) | 8.8 km for 2 symbols at 30 kHz |
| 3G UMTS | No fixed limit | |

Hyperion uses special subframe configuration 7 by default for TD-LTE. Configurations 0 and 5 give the longest guard periods. For a TDD study with distant receivers, choose the configuration the network uses.

A radio preset can also carry the maker's rated cell radius, such as 5 km for the Nova430e. A sector then serves only up to the shorter of that radius and the network's limit. The results table and map legend show the radios' limit beside the network's, and the cell readout names the range that applies to the serving sector.

## Indoor coverage

Building entry loss weakens the signal in both directions. The planner uses ITU-R P.2109-2 for a terrestrial path at horizontal incidence. It takes the loss that the chosen share of buildings does not exceed, for traditional or thermally efficient construction. The default is the median for traditional buildings. A fixed loss is also available. Indoor service needs the threshold after the downlink loss and an uplink margin that covers the loss at the uplink frequency. [ITU-R P.2109-2, equations 1 to 10 and Table 1](https://www.itu.int/rec/R-REC-P.2109)

```text
A = F⁻¹(P) × (u + v log10 f) + r + s log10 f + t (log10 f)² + 0.212 |θ|
B = F⁻¹(P) × (y + z log10 f) + w + x log10 f
Building entry loss = 10 log10(10^(0.1 A) + 10^(0.1 B) + 10^(0.1 × −3.0))   f in GHz, θ = 0°
```

At 780 MHz the median traditional building loses 14.2 dB, and 80% of traditional buildings lose up to 21.0 dB. The median thermally efficient building loses 31.4 dB. The loss varies only slowly with frequency in the traditional model, reaching 15.0 dB at 2 GHz and 15.7 dB at 3.5 GHz. Indoor service is a subset of outdoor service.

## Coverage views

- **Indoor and outdoor** uses two shades to distinguish indoor and outdoor service from outdoor service alone. Downlink-only cells are grey.
- **Signal level** colours one network's served cells in 5 dB steps above its threshold.
- **Best server** colours one network's served cells by their strongest sector.
- **Best technology outdoors** and **Best technology indoors** colour each cell by the newest technology with service there, across all networks. Grey marks a cell where a downlink is received without service.

Use the legend to read the different service and technology classes. Hover over a cell to inspect each network's service at that point.

## Equipment presets

The [equipment catalogue](dist/equipment-data.js) includes Baicells and cellXica radios, external antennas and outdoor receivers. Radio variants define the tuning range, channel widths and power. The carrier must fit within the selected range. Check the source notes on the preset for estimated values, model variants and the date of each specification.

- An integrated radio uses its fitted antenna pattern and zero external jumper loss. For example, the Nova230i Pro uses an integrated antenna.
- An external radio such as the Nova230 Pro uses a separate antenna. Hyperion checks band coverage, including paired uplink frequencies for FDD, and excludes antennas with a known insufficient power rating. Verify the rating if absent. New external installations use 0.5 dB of jumper loss.
- The Aurora243 has separate presets for the integrated panel and an external feed. Choose the installation you are modelling.

### Power limits

The **Power limit** menu offers planning presets for certain US and Canadian bands. To check an ordinary sector Hyperion adds the per-port power, the number of transmitting ports expressed in dB, and antenna gain, then subtracts feeder loss. A dual-polarised EIRP preset already includes the port and gain contributions.

```text
EIRP            = conducted power per port + 10 log10(transmit ports) + antenna gain − feeder loss
EIRP in B_ref   = EIRP − 10 log10(max(1, channel width / B_ref))
EIRP density    = EIRP − 10 log10(max(1, channel width / 1 MHz))
```

The selected rule can cap the power of a new sector. The calculation uses the more restrictive of the applicable EIRP and density caps. Check the current conditions of the actual licence or grant before operating any radio. The planner cannot determine which rules apply at the site.

### Outdoor CPE

In **Networks**, use **Phone or CPE** to select the receiver. A phone uses the project antenna gain and the network's phone transmit power. For each supported network, a customer premises equipment (CPE) preset applies the antenna gain and transmit power for that band. Other networks retain the phone settings. Check receiver height and power after switching. Use the outdoor service figures for a rooftop receiver.

## People covered

Each study grid cell holds an estimate of the people who live there, from census counts bundled with the planner.

| Region | Input | Placement on the map |
| --- | --- | --- |
| United Kingdom | 2021 census data for England, Wales and Northern Ireland and 2022 data for Scotland | Each area's residents are placed at its population-weighted centre. |
| United States and Puerto Rico | 2020 Census redistricting data | Populated blocks contribute their counts at their internal points. The bundle groups points in 30 arc-second cells. |
| Canada | 2021 Census | Each dissemination area's residents are divided equally among its blocks and grouped in 30 arc-second cells. |

A census point adds its count to the cell that holds it. A 30″ cell adds its density times the study cell's area, averaged over sample points when a study cell spans several 30″ cells. Hyperion estimates residents in each service class, for each best technology and for each strongest sector. Project totals count a cell once when any network serves it. **Compare Coverage** also counts the people in cells that gain or lose service.

Census counts show where people live, so daytime, workplace and seasonal populations differ. A centroid or block point falls in one cell even when its area spans several, so small studies and coarse grids can miscount near their edges. Results round counts of 100 or more to three significant figures. A study outside these countries shows no count. The CSV export gives each cell's estimate, and the GeoJSON export names the census sources. Sources and licences are listed in [the geographic data notes](dist/geo-sources.txt) and [third-party notices](dist/third-party-notices.txt).

## Propagation options

**Automatic terrain (new projects).** Inside the verified inland Midlands polygon, paths at up to 6 GHz run P.1812. For other paths through 20 GHz the planner uses Longley–Rice with the available terrain. Above 20 GHz and below 37 GHz, automatic mode uses the 3GPP urban macro model without a terrain profile. Its distance and height limits still apply. Detailed UK grids take precedence over the global elevation layer. Outside their footprint, the bundled NOAA GLOBE layer provides a regional estimate on a two arc-minute grid, about 3.7 km between rows. Small hills and street-level obstructions require a finer terrain grid. Point analysis and automatic-mode grid exports identify the selected model. An explicit model selection is preserved on reopening a project.

**Downloaded study terrain.** Geo Data can download Mapterhorn elevations for a site group or the selected calculation area between 85° north and south. The application samples the Terrarium tiles into a WGS 84 grid and stores it in the project. The displayed metre spacing describes the output grid from north to south. The original terrain sources and their accuracy vary by location. Outside the saved grid or where a tile has missing elevations, the model uses bundled terrain. An imported survey grid remains the sole terrain source when selected. [Terrain tiles](https://mapterhorn.com/data-access/) [Regional source credits](https://mapterhorn.com/attribution/)

**ITU-R P.1812-6.** The regional planner runs the pinned Communications Research Centre Canada implementation of this revision. It supplies uniformly spaced elevations, uniform atmospheric planning inputs (refractivity gradient 40 N-units/km and sea-level refractivity 320 N-units), vertical polarization and an inland radio-climatic zone. A full P.1812 calculation starts at 350 m. The near-field planning approximation uses free space plus profile diffraction up to 250 m and a smooth transition between the two models from 250 to 350 m. The regional support check requires an inland path in the verified Midlands area. Both time and location inputs to P.1812 use the median (50%). A separate planning fade margin is subtracted once after the link budget. A receiver reading in Point Analysis shows both the pre-margin estimate and the final RSRP when a margin is entered. [ITU-R P.1812-6](https://www.itu.int/rec/R-REC-P.1812-6-202109-S/en), [CRC-COVLIB implementation](https://github.com/ic-crc/crc-covlib/tree/eb0836dad9)

**P.1812 clutter methods.** With **Heights along the terrain profile**, mapped built-up and tree-covered cells add representative heights to interior terrain samples. The **Receiver loss by land-cover class** option calculates with the selected elevation source and then applies the entered loss once for the receiver’s mapped class. It is intended for reconstructing a study that specifies receiver losses. The operator supplies receiver-class loss and fading margin values for the study.

**Longley–Rice.** Every link requires elevations between the selected terminals. From 1.25 km, the engine runs NTIA’s reference point-to-point Irregular Terrain Model on an equally spaced ground profile. It uses median time, location and situation (50% each), mobile variability, vertical polarization, the selected radio climate, surface refractivity 301 N-units, relative permittivity 15 and conductivity 0.005 S/m. Maritime temperate over land is the default. Choose the radio climate for the study area in the propagation settings. Frequency is limited to 30–20,000 MHz and terminal heights to 0.5–1,000 m. Up to 1 km, the planner uses free-space loss plus diffraction from the dominant terrain edge. From 1 to 1.25 km, it blends the two path-loss estimates continuously. Point Analysis identifies the method used at each receiver. The NTIA propagation region and the geometric line-of-sight label describe different calculations. The distribution includes the [compiled JavaScript solver](dist/itm.js) and [NTIA notice](dist/licenses/NTIA-ITM.txt). [NTIA Irregular Terrain Model](https://github.com/NTIA/itm)

**Mapped terminal clutter.** The optional terminal correction in Longley–Rice uses the most detailed bundled land-cover map at the receiver and transmitter. For built-up cells it assumes the suburban representative height of 10 m. For tree cover it assumes 15 m. For a terminal below that height, the solver calculates the basic loss to the representative height and adds the ITU-R P.2108-1 §3.1 terminal correction, with 27 m street width. It handles the two ends separately and uses the physical antenna heights for the antenna pattern. The correction applies at 30 MHz to 3 GHz. Open, other and unmapped cells use the bare-earth solution. Individual buildings, along-path foliage and indoor loss require further data. Select **Bare earth only** to isolate the effects of topography. [ITU-R P.2108-1](https://www.itu.int/rec/R-REC-P.2108-1-202109-I/en), [ESA WorldCover](https://esa-worldcover.org/en/data-access)

**Free space.** Loss is 20 log10(4πd/λ). The wavelength λ and slant distance d are in metres. Slant distance uses the great-circle ground separation and the difference between the two antenna heights on level ground. The software floors slant distance at 1 m to keep the logarithm finite. Antenna near-field effects require a separate analysis. [ITU-R P.525](https://www.itu.int/rec/R-REC-P.525-5-202411-I/en)

**Log-distance.** Loss is free-space loss at 1 m plus 10n log10(d / 1 m), where n is the chosen path-loss exponent. The same level-ground geometry applies. At n = 2 the result equals free space. Fit n to measurements from the intended environment. Extrapolating past the measured distance range adds uncertainty. [Sun et al., equation 2](https://arxiv.org/abs/1511.07311)

**Terrain diffraction.** The engine samples elevations along the great circle using the active terrain profile spacing and adds the antenna heights to the ground elevations at the endpoints. Each intermediate sample gains a curvature correction of d₁d₂/(2Rₑ), with Rₑ equal to four thirds of Earth’s mean radius. The profile plots corrected terrain against the straight radio path. The first Fresnel radius is √(λd₁d₂/(d₁+d₂)). [ITU-R P.526](https://www.itu.int/rec/R-REC-P.526-16-202511-I/en)

The largest diffraction parameter v across the sampled path determines the single knife-edge loss added to free space. Here h is the corrected obstacle height above the ray and v = √2 h / Fresnel radius. For v ≤ −0.78, loss is zero. Otherwise the calculation uses the P.526 section 4.1 approximation. Terrain cells with missing elevations at either end or on the path give an unknown link. This method excludes cumulative multi-edge diffraction, buildings and vegetation. The detailed local terrain comes from the Environment Agency LiDAR DTM at 20 m post spacing. OS Terrain 50 supplies local fallback and regional coverage. Both use bare earth in metres above Ordnance Datum Newlyn. [OS Terrain 50](https://www.ordnancesurvey.co.uk/products/os-terrain-50), [Bundled data extent and processing](dist/geo-sources.txt)

**3GPP urban macro NLOS.** The implementation takes the larger of the two-slope line-of-sight loss and the urban macro non-line-of-sight expression in Table 7.4.1-1. Frequency must be above 500 MHz and below 37 GHz, horizontal distance 10–5,000 m inclusive, and receiver height 1.5–22.5 m inclusive. The tabulated base-station height is 25 m. Other configured heights above 1 m use the entered geometry and depart from the nominal scenario. The calculation uses a fixed effective environment height of 1 m. Above a receiver height of 13 m this is one of several possible standard cases. The map shows deterministic path loss with zero shadow-fading draw. [3GPP TR 38.901 v19.3.0, Table 7.4.1-1 and notes](https://www.etsi.org/deliver/etsi_tr/138900_138999/138901/19.03.00_60/tr_138901v190300p.pdf#page=37)

## Interpreting the area

- **Eligible** means the cell centre lies inside at least one enabled transmitter’s search radius on that network.
- **Valid** means at least one eligible transmitter yielded a prediction. The best server is the strongest calculable signal on the network. Equal strengths select the first listed sector.
- **Partial comparison** means another eligible transmitter at the same cell could not be evaluated. That transmitter could change the best server or raise the predicted signal.
- **Outdoor service** means the strongest calculable signal meets the threshold, the strongest sector receives the handset and the sector lies within the cell range. A cell with no calculated link is unknown.
- **Indoor service** means the same holds after the building entry loss in both directions.
- **Downlink only** means the cell meets the threshold but a handset there cannot reach its strongest sector, or lies beyond the cell range. These cells are not counted as served.
- Project-wide totals count a cell once when any network serves it. CSV and GeoJSON exports from the app include served grid points. The underlying study engine can also return all valid points and the reason for downlink-only reception.

Grid dimensions adapt to the selected 65,536-, 262,144- or 1,048,576-cell ceiling. New studies use high detail and target a 50 m cell spacing. The reported spacing is nominal. Area sums use each row’s spherical cell area, `R² × Δlongitude × [sin(north latitude) − sin(south latitude)]`, with angles in radians. Disk boundaries and coverage contours are sampled at cell centres, so their estimated areas change with resolution. Covered area divided by eligible area includes unknown territory in the denominator. Dividing by valid area describes only the area with computed predictions.

## Field comparisons

Import a CSV with `lat`, `lon` and `rsrp_dbm`. Optional `label` and `site_id` columns identify the location and transmitter. Without a transmitter ID, the planner compares the reading with the strongest sector on the first LTE network, falling back to the first network if there is no LTE carrier. Check that readings and predictions refer to the same carrier and signal metric. The [example measurements](dist/synthetic-coventry-measurements.csv) are synthetic.

Comparison error equals predicted signal before the planning fade margin minus observed signal. A positive bias means the model tends to predict stronger signals than measured. Root mean square error gives more weight to large discrepancies. Only matched readings contribute to these summaries.

## Reproducing the numeric checks

Run the test files from the repository root with Node.js 22 or newer. They use the built-in Node test runner.

```sh
node --test tests/*.test.cjs
```

- [Seven uplink tests](tests/uplink.test.cjs) check sensitivity, link margins, downlink-only classification, grid totals, CSV and GeoJSON fields, input validation and earlier project settings.
- [Four population tests](tests/population-bundles.test.cjs) decode the census bundles, compare their totals with the reference counts and check placement at sample locations including Coventry, Detroit and Windsor, Whitehorse and the Atlantic Ocean.
- [Two Coventry tests](tests/coventry.test.cjs) check the synthetic readings and reproduce the example grid, including its downlink-only area.
- [Six international tests](tests/global.test.cjs) verify offline lookup and terrain-based coverage calculations in Nairobi, São Paulo, Tokyo, Sydney, Toronto and Lisbon.

For the default LTE uplink, two 180 kHz resource blocks, a 3 dB noise figure, a −1 dB SINR requirement and a 1 dB interference margin give **−115.4370 dBm** receiver sensitivity. At 40 dBm per port on a 20 MHz channel, a 23 dBm handset on the same frequency needs **−129.2288 dBm** RSRP to reach that threshold. The configured downlink threshold can impose a stronger requirement.

The tests check calculations and data handling. Assess field accuracy separately with local measurements, verified transmitter settings and appropriate terrain data.
