# Where the data comes from

- **Titanic** (`data/train.csv`, `data/titanic/train.csv`): the passenger list
  of the RMS Titanic as compiled from Encyclopedia Titanica and distributed
  by Vanderbilt University's biostatistics department, in the 891-row
  training split that Kaggle's "Titanic: Machine Learning from Disaster"
  made familiar. The records are public domain. `data/test.csv` in the
  data-first-look example is not Kaggle's test set: it is 200 rows cut
  from the same training split, 40 of them copied unchanged from
  `train.csv` and 3 duplicated, so that a leakage check has something to
  find.
- **`data/trips.parquet`**: three synthetic trips (`trip_id`, `started`,
  `km`), there so that a first look has a Parquet file beside a CSV.
- **`data/train.csv` in the MLOps pipeline** (`x1`, `x2`, `label`): 400
  synthetic rows, two Gaussian blobs (180 rows labelled `0` around
  (-0.7, -0.4), 210 labelled `1` around (0.7, 0.35)) and ten rows labelled
  `2` near the origin that the data contract rejects.
- **`data/sales.csv`**: six synthetic rows (three cities, two months, one
  missing value).
- **`data/churn.csv` in the local-champion example**: 600 synthetic
  customers (`customer_id`, `region`, `age`, `tenure_months`, `plan`,
  `monthly_fee`, `support_calls`, `churned`), drawn with a fixed seed so that
  support calls, short tenure and the basic plan raise the chance of
  churning; 30.5% churn.
- **`docs/` in the PII spans example**: twelve invented documents, filled by
  `extension-mlops-nlp`'s own generators with a fixed seed. Every IBAN,
  account, JMBG, PIB, TCKN, VKN and card number passes its checksum and
  belongs to nobody; names, firms and addresses are random pairs of common
  ones. `labels/gold.example.jsonl` marks every span of them, written
  where the generator placed each value.
- **Kestrel Outdoor** (`docs/`): an invented shop, its policies and its
  products, written for the examples. Any resemblance to a real shop is
  accidental.

- **The robotics sites** (`examples/robotics-sites/`): `plant.json` is an
  invented assembly hall, drawn for the example. The warehouse, the
  bookstore and the house are not in this repository: `worlds/fetch.sh`
  fetches AWS RoboMaker's Gazebo worlds
  (`aws-robotics/aws-robomaker-small-warehouse-world` at `ee0af73`,
  `aws-robomaker-bookstore-world` at `f5a2aaa`,
  `aws-robomaker-small-house-world` at `ff9631c`, each under MIT-0) onto
  your machine, and the site files are made from them there.

Everything in this repository is under the MIT licence in `LICENSE`.
