# Catalonia mosquito nowcast

Daily estimates of the activity of the tiger mosquito (*Aedes albopictus*) in Catalonia, for a typical lowland town,
and maps of the tiger mosquito by municipality and at 200 m. The site,
[labs.mosquitoalert.com/catalonia-nowcast](https://labs.mosquitoalert.com/catalonia-nowcast/), shows them as charts
and maps, in English, Catalan and Spanish. This repository holds the site's code; every estimate it has published is
in [Mosquito-Alert/catalonia-nowcast-data](https://github.com/Mosquito-Alert/catalonia-nowcast-data), with a
description of each file. The site is a preview: it is still being built, and its pages and wording may change.

Only Barcelona's smart traps feed the daily estimates. They come from the smart-trap model that the
[Barcelona mosquito nowcast](https://labs.mosquitoalert.com/barcelona-nowcast/) fits every morning to Barcelona's
smart traps, the model of the article *Nowcasting, Hindcasting, and Forecasting Urban Vector Mosquitoes for Public
Health Decision-Making* (Palmer et al., submitted), run with one weather series for Catalonia: at each hour, the mean
of the ERA5-Land weather record over six low-lying urban areas, each with the same weight (Barcelona, the Vallès,
Girona, Reus, Lleida and Manresa), with the sunrise and sunset of Manresa, near their middle. The changes from day to
day follow that mean weather; the course of the season and the level are Barcelona's. The curve stands for a typical
lowland town, not for any one place: inland, as in Lleida, summers are hotter and winters colder than on the coast.

The maps by municipality and at 200 m come from another model, built on the reports of Mosquito Alert's participants
across Catalonia since 2018: the site's pages say what it is.

## Licence

The site's own code is under the GNU General Public License v3.0 (`LICENSE`); the data, in
[Mosquito-Alert/catalonia-nowcast-data](https://github.com/Mosquito-Alert/catalonia-nowcast-data), are under the
[Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) licence. The
libraries in `assets/vendor/` keep their own licences (the files beside them): d3 and Observable Plot (ISC), Leaflet
(BSD 2-Clause).

## How to cite

Palmer JRB, Eritja R, Sanpera-Calbet I, Montalvo T, Encarnação J, Michaelakis A, Molina I, Bartumeus F.
Nowcasting, Hindcasting, and Forecasting Urban Vector Mosquitoes for Public Health Decision-Making. Submitted.
Code: [doi:10.5281/zenodo.24609858](https://doi.org/10.5281/zenodo.24609858).

## Funding

This project has received funding from the European Research Council (ERC) under the European Union’s Horizon 2020
research and innovation programme (Grant agreement No. 853271), and from the European Union's Horizon Europe
programme (E4Warning, 101086640). The content of this website represents the views of the author only and is his
sole responsibility. The European Commission does not accept any responsibility for the use that may be made of the
information it contains.
