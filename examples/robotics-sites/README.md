# Four places for a robot to work in

Four *sites* for IVYX Robotics: places a wheeled base is laid out in, with
walls where something is in the way. One is drawn by hand and is in this
folder. Three are made on your machine from published simulator worlds,
which the Scene then draws with their own models.

| Site | What it is | Floor | Where it comes from |
|---|---|---|---|
| `plant` | An assembly hall: three machining centres, a belt, two station tables, a fenced welding cell, two racks, columns, pallets | 14 × 9 m | A plan drawn for this example (`plan/make-site.mjs`). No robot has seen it. |
| `warehouse` | A small warehouse with shelving, 24 models | 14 × 21 m | AWS RoboMaker's small warehouse world |
| `bookstore` | A bookstore with its shelves and tables, 139 models | 16 × 15 m | AWS RoboMaker's bookstore world |
| `house` | A small house, room by room, 85 models | 19 × 12 m | AWS RoboMaker's small house world |

The hall says what stands in it: each machine, the belt, the tables, the
racks, the fence, the columns and the pallets has a kind, and the Scene
draws each kind at its own height and in its own colour.

The three worlds look like what they are. A site made from a world keeps
two things: a plan cut from the models' collision meshes at the height a
small base meets, and the list of the models' visual meshes, which the
Scene draws over the plan with their textures.

## Set up

Open the folder in IVYX Studio. The hall is ready; bring a TurtleBot3
into it with `robotics.robot.import`:

```json
{ "robot": "tb3-burger", "bench": "site", "site": "plant" }
```

It fetches the robot, writes it under `robots/tb3-burger/` with the place
as its bench, and drives it a metre and a quarter turn to check the model.

For the three worlds, fetch them first (146 MB, kept out of git):

```sh
sh worlds/fetch.sh
```

Then make each place with `robotics.site.fromWorld`:

```json
{ "world": "worlds/small-warehouse/worlds/no_roof_small_warehouse/no_roof_small_warehouse.world", "target": "warehouse" }
{ "world": "worlds/bookstore/worlds/bookstore.world", "target": "bookstore" }
{ "world": "worlds/small-house/worlds/small_house.world", "target": "house" }
```

Each writes `.punica/robotics/sites/<target>.json`. Bring the robot in
with the same import as above, the new `site`, and `"overwrite": true`.
The **Look** button over the Scene turns the models off and shows the plan
the simulator holds.

## What the look is not

The models are drawn, not simulated. What the robot meets, what its lidar
finds and what a proof names are the plan's walls, and a camera on the
robot sees those walls and not the models.

`robotics.site.fromWorld` needs the Studio window; the `ivyx` terminal
refuses it, because reading a mesh needs the window's parser.

A world may ship a map for navigation in another frame than the world
itself (the small warehouse's is a quarter turn off), so a site made from
such a map does not lie under the world's models. That is why the plan
here is cut from the models.

## Not measured yet

This example has no *Try* table. The four places were laid out and looked
at in the Scene; nothing was asked of the assistant here and no behavior
was proven in any of them. A proof on `plant` would prove a behavior in a
place that does not exist.

## How the hall was made

`plan/make-site.mjs` draws the hall as boxes on a grid and hands the grid
to `siteFromOccupancy` from `extension-robotics` (`src/data/site.ts`),
bundled for Node, so the file is the product's own format:

```sh
esbuild <extension-robotics>/src/data/site.ts --bundle --format=cjs --platform=node --outfile=site-lib.cjs
node plan/make-site.mjs "$PWD/site-lib.cjs" .punica/robotics/sites/plant.json
```

Needs `extension-robotics` 0.58.0 or newer for the three worlds, and
0.57.0 for the hall alone.
