# Hyperion RF Planner

**Plan a mobile network anywhere in the world, straight from your browser.**

Search for a city, place a mast and see how far the signal could travel. Turn the antenna, change the frequency or move the site and see the map change with you. Hyperion checks the path in both directions, from mast to phone and back again, so you can plan for service indoors and out.

[**Launch the planner**](https://lodestarnetworks.github.io/hyperion-rf-planner/) &nbsp; | &nbsp; [Download for offline use](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/latest) &nbsp; | &nbsp; [Explore the radio models](MODELS.md)

No account, subscription or API key. Run the calculations on your own device, from a single rural site to a multi-carrier 2G, 3G, 4G or 5G study.

[![An illustrative LTE signal map in Hyperion RF Planner](docs/coventry.png)](https://lodestarnetworks.github.io/hyperion-rf-planner/)

*An example LTE prediction for Coventry, UK. All three sites are fictional.*

## Start anywhere

1. Choose **Find a place** and enter a city and country such as `Nairobi, Kenya`, `São Paulo, Brazil` or `Tokyo, Japan`. For an exact location, paste latitude and longitude, for example `-33.86785, 151.20732`.
2. Select the result and choose **Add site here**. Name your site, choose a radio or enter custom settings, then set the antenna height and direction. Select **Add site** to calculate coverage.
3. Switch between signal level, **Indoor and outdoor** and **Best server**. Click the map to inspect a receiver, the terrain profile and the link budget.
4. Open **Study results** for predicted coverage areas. Save your project or export a map, CSV or GeoJSON.

To see a finished network first, select **Explore the Coventry example**. You can reopen it at any time from the **Project** menu.

## From the world map to a single site

The offline map includes global terrain and an index of more than 33,000 cities and towns outside the UK, plus a separate UK place index. Coordinates let you plan beyond named places. The first web visit loads the bundled datasets and may take a moment.

| Available worldwide | How to use it |
| --- | --- |
| Terrain and radio paths | Start with the included NOAA elevation grid. Download more detailed terrain in **Geo Data** where available, or import your own survey grid. |
| Network design | Mix GSM, UMTS, LTE and 5G NR carriers. Adjust sector bearings, beamwidth, downtilt, power and receiver type. |
| Two-way service | Check signal strength, the return path from the phone and cell range. Estimate building entry loss in both directions. |
| Field measurements | Import CSV readings and compare them with predictions. Export the differences for further analysis. |

**Regional detail varies.** Global fallback terrain has about 3.7 km between latitude samples and can smooth over local ridges. A finer prediction grid cannot recover features missing from the source terrain. Detailed offline roads and mapped land cover focus on the UK. Optional online street detail is available through OpenFreeMap. Population estimates use bundled residential census data for the UK, US including Puerto Rico, and Canada.

Automatic mode selects ITU-R P.1812-6 for supported inland Midlands paths up to 6 GHz, Longley-Rice for other supported paths through 20 GHz and a 3GPP urban model for higher supported frequencies. Check [model assumptions](MODELS.md) and [data sources](dist/geo-sources.txt) before using a prediction for a deployment. Verify it against local measurements.

<details>
<summary><strong>See the same network in the indoor and outdoor service view</strong></summary>

![Predicted two-way service for the illustrative Coventry network](docs/two-way.png)

Dark blue shows predicted indoor and outdoor service. Light blue indicates outdoor service only. The example uses three LTE Band 40 sites, a 75 m grid and a 4 km calculation radius per site. Try the [synthetic measurement CSV](dist/synthetic-coventry-measurements.csv) to see how comparisons work.

</details>

## Run offline

Download the [portable ZIP](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/latest), extract the entire folder and open `index.html`.

On Ubuntu, download the [Debian package](https://github.com/lodestarnetworks/hyperion-rf-planner/releases/latest). In the download directory, run the command below and open **Hyperion RF Planner** from Applications.

```sh
sudo apt install ./hyperion-rf-planner_1.2.4_all.deb
```

The reference map opens offline. Calculations and project storage stay on your device. Save a project file before clearing browser data. Online street detail sends tile coordinates to OpenFreeMap, detailed terrain downloads request tiles from Mapterhorn and full Great Britain postcode lookups use Postcodes.io. Your project exports can include site locations, notes and imported measurements.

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
