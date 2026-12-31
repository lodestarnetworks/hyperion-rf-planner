# Hyperion RF Planner

**Your mast can reach the phone. Can the phone reach back?**

Place a mast, aim the antennas and see where people could get service indoors and out. Hyperion puts 2G, 3G, 4G and 5G radio planning in your browser. No account, API key or installation required.

[**Open Hyperion RF Planner**](https://lodestarnetworks.github.io/hyperion-rf-planner/) &nbsp; | &nbsp; [Download for offline use](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/latest) &nbsp; | &nbsp; [How the models work](MODELS.md)

[![Predicted signal strength from three illustrative LTE sites in Coventry, shown in Hyperion RF Planner](docs/coventry.png)](https://lodestarnetworks.github.io/hyperion-rf-planner/)

## Find the missing 5.97 km²

Open the planner and choose **Try the example**. Three fictional sites cover parts of Coventry. In this simulation, **1,064 grid points** receive enough signal from a mast but the phone cannot reach it in return. Count those points as service and the map overstates outdoor coverage by **5.97 km²**.

1. Start with **RSRP signal level** to see the signal arriving at the phone.
2. Switch the coverage menu to **Indoor and outdoor**. Dark blue shows predicted service indoors and outdoors. Light blue shows outdoor service only.
3. Click a location to inspect its terrain profile and link budget. Open **Study results** to see where the return path falls short and how many residents could get service.
4. Expand **Sites** and untick **Stoke**. Watch how the footprint changes, then turn it back on.

[![Coventry in the indoor and outdoor service view, with the same three sites](docs/two-way.png)](docs/two-way.png)

*The sites and results are simulated.* The demo uses LTE Band 40 at 2330 MHz, a 75 m grid, a 4 km calculation radius per site, a 23 dBm phone, 50 uplink resource blocks and a 6 dB uplink interference margin. These settings illustrate a wide uplink allocation. The [example tests](tests/coventry.test.cjs) reproduce the results.

## Plan your own network

- **Start with a place.** Search for a town, UK postcode district or coordinates. Select **Add site here**, choose a radio or enter your own settings, then set height, power and bearing.
- **Compare options.** Add a second carrier, move a site, adjust downtilt or switch between a handset and an outdoor receiver. Compare signal, best serving sector and the highest generation with service.
- **Follow the path.** Inspect line of sight and terrain. Automatic mode uses ITU-R P.1812-6 on supported inland Midlands paths up to 6 GHz, Longley-Rice for other supported paths up to 20 GHz, and a separate 3GPP urban model above 20 GHz.
- **Count residents.** Estimate the population in the predicted service area using bundled UK, US and Canadian census data. These estimates describe where people live.
- **Check the map against a drive test.** Import CSV readings in **Measurements** and inspect prediction errors. Try the [eight synthetic Coventry readings](dist/synthetic-coventry-measurements.csv) first.
- **Take the work with you.** Save the editable project as an `.rfplan.json` file, export a PNG map or take served grid points into a GIS as CSV or GeoJSON.

The study checks signal thresholds, the return link and cell range. Terrain detail varies by location. Verify local conditions, antenna settings and measurements before making a deployment decision. [Read the assumptions and limits](MODELS.md).

## Run offline

**Any desktop browser.** Download the [portable ZIP](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/latest), extract the entire folder and open `index.html`. The first web visit and the download include large map and terrain datasets.

**Ubuntu.** Download the [Debian package](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/latest). In the download directory, run the command below and open **Hyperion RF Planner** from Applications.

```sh
sudo apt install ./hyperion-rf-planner_1.2.3_all.deb
```

**Local data.** The reference map opens offline. Calculations and project storage stay on your device. Save a project file before clearing browser data. Online street detail sends tile coordinates to OpenFreeMap, detailed terrain downloads request tiles from Mapterhorn and full Great Britain postcode lookups use Postcodes.io. Your project exports can include site locations, notes and imported measurements.

## Work with the code

The browser application lives in [dist](dist) and runs without a build step. To serve it locally, run the following from the repository root and visit [localhost](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Use Node.js 22 or later for the tests. The Ubuntu build uses `dpkg-deb` and the GTK / WebKit launcher in [planner.py](planner.py).

```sh
node --test tests/*.test.cjs
./packaging/build-deb.sh
```

The repository includes the editable application, desktop launcher, precompiled JavaScript propagation engines and processed data layers. The original solver build tools and atlas generation scripts are outside this distribution.

## Credits

Hyperion RF Planner by [Lodestar Networks](https://github.com/lodestarnetworks). Original application code is [MIT licensed](LICENSE). Maps, elevation data, census layers, fonts and third-party components retain their own terms. See [dataset sources](dist/geo-sources.txt), [third-party notices](dist/third-party-notices.txt) and [licences](dist/licenses).

Coventry maps contain OS data © Crown copyright and database right 2026, Environment Agency information © 2022, ESA WorldCover 2021, Natural Earth, GeoNames and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via Protomaps. The regional OpenStreetMap extract is distributed under the [ODbL](dist/licenses/ODbL-1.0.txt).
