# Hyperion RF Planner for Ubuntu

**Plan a mobile network anywhere in the world, right on your Ubuntu PC.**

Place a mast, aim the antennas and see where a phone could get service, indoors and out. Hyperion brings 2G, 3G, 4G and 5G planning to a single desktop app. From the first terrain profile to a multi-site coverage map, the calculations run on your own PC.

[**Download for Ubuntu (.deb)**](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/download/v1.2.5/hyperion-rf-planner_1.2.5_all.deb) &nbsp; | &nbsp; [Release notes and checksum](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/tag/v1.2.5) &nbsp; | &nbsp; [How it works](MODELS.md)

Install once and take your maps into the field. The desktop app includes offline terrain and place search, with no account, subscription or API key required.

![Hyperion RF Planner running on Ubuntu with an illustrative LTE signal map](docs/coventry.png)

*An example LTE prediction for Coventry, UK. All three sites are fictional.*

## Install on Ubuntu

1. Download [hyperion-rf-planner_1.2.5_all.deb](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/download/v1.2.5/hyperion-rf-planner_1.2.5_all.deb).
2. Open the file in Ubuntu’s software installer and select **Install**. Alternatively, open a terminal in the download folder and run the command below.
3. Launch **Hyperion RF Planner** from **Applications**. The world map opens on first launch.

```sh
sudo apt install ./hyperion-rf-planner_1.2.5_all.deb
```

Tested on Ubuntu 24.04 LTS. The first install may need internet access for Ubuntu dependencies. After installation, you can plan offline and double-click a saved `.rfplan.json` study to reopen it.

## Start anywhere

1. Choose **Find a place** and enter a city and country such as `Nairobi, Kenya`, `São Paulo, Brazil` or `Tokyo, Japan`. For an exact location, paste latitude and longitude, for example `-33.86785, 151.20732`.
2. Select the result and choose **Add site here**. Name your site, choose a radio or enter custom settings, then set the antenna height and direction. Select **Add site** to calculate coverage.
3. Switch between signal level, **Indoor and outdoor** and **Best server**. Click the map to inspect a receiver, the terrain profile and the link budget.
4. Open **Study results** for predicted coverage areas. Save your project or export a map, CSV or GeoJSON.

To see a finished network first, select **Explore the Coventry example**. You can reopen it at any time from the **Project** menu.

## From the world map to a single site

The offline map includes global terrain and an index of more than 33,000 cities and towns outside the UK, plus a separate UK place index. Coordinates let you plan beyond named places.

| Available worldwide | How to use it |
| --- | --- |
| Terrain and radio paths | Start with the included NOAA elevation grid. Download more detailed terrain in **Geo Data** where available, or import your own survey grid. |
| Network design | Mix GSM, UMTS, LTE and 5G NR carriers. Adjust sector bearings, beamwidth, downtilt, power and receiver type. |
| Two-way service | Check signal strength, the return path from the phone and cell range. Estimate building entry loss in both directions. |
| Field measurements | Import CSV readings and compare them with predictions. Export the differences for further analysis. |

**Regional detail varies.** Global fallback terrain has about 3.7 km between latitude samples and can smooth over local ridges. A finer prediction grid cannot recover features missing from the source terrain. Detailed offline roads and mapped land cover focus on the UK. Optional online street detail is available through OpenFreeMap. Population estimates use bundled residential census data for the UK, US including Puerto Rico, and Canada.

Automatic mode selects ITU-R P.1812-6 for supported inland paths in the English Midlands up to 6 GHz, Longley-Rice for other supported paths through 20 GHz and a 3GPP urban model for higher supported frequencies. Check [model assumptions](MODELS.md) and [data sources](dist/geo-sources.txt) before using a prediction for a deployment. Verify it against local measurements.

<details>
<summary><strong>See the same network in the indoor and outdoor service view</strong></summary>

![Predicted two-way service for the illustrative Coventry network](docs/two-way.png)

Dark blue shows predicted indoor and outdoor service. Light blue indicates outdoor service only. The example uses three LTE Band 40 sites, a 75 m grid and a 4 km calculation radius per site. Try the [synthetic measurement CSV](dist/synthetic-coventry-measurements.csv) to see how comparisons work.

</details>

## Save and share a study

Use **Save project file** to take an editable study to another PC. Export a PNG for a report or send served grid points to a GIS as CSV or GeoJSON. Check project files for site coordinates, notes and imported measurements before sharing them.

The reference map opens offline. Projects and calculations stay on the PC. Optional online street detail sends tile coordinates to OpenFreeMap, terrain downloads request tiles from Mapterhorn and full Great Britain postcode lookups use Postcodes.io.

## Build the Ubuntu package

[planner.py](planner.py) opens a GTK 3 desktop window with an embedded WebKitGTK view. The app reads its interface, calculation engines and map layers directly from [dist](dist). It runs without a local server.

The build uses standard Ubuntu packaging tools. Node.js 22 or newer is needed only to run the tests.

```sh
node --test tests/*.test.cjs
./packaging/build-deb.sh
sudo apt install ./build/hyperion-rf-planner_1.2.5_all.deb
hyperion-rf-planner
```

The repository includes the editable application, desktop launcher, precompiled JavaScript propagation engines and processed data layers. The original solver build tools and atlas generation scripts are outside this distribution.

## Credits

Hyperion RF Planner by [Lodestar Networks](https://github.com/lodestarnetworks). Original application code is [MIT licensed](LICENSE). Maps, elevation data, census layers, fonts and third-party components retain their own terms. See [dataset sources](dist/geo-sources.txt), [third-party notices](dist/third-party-notices.txt) and [licences](dist/licenses).

Coventry maps contain OS data © Crown copyright and database right 2026, Environment Agency information © 2022, ESA WorldCover 2021, Natural Earth, GeoNames and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via Protomaps. The regional OpenStreetMap extract is distributed under the [ODbL](dist/licenses/ODbL-1.0.txt).
