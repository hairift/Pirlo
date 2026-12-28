---
title: "From Bruno"
description: "Import an OpenCollection YAML or legacy .bru collection folder into Pirlo."
---

Use your existing Bruno collection folder. Pirlo reads OpenCollection folders with `opencollection.yml` and legacy Bruno folders with `bruno.json` and `.bru` files.

## Import into Pirlo

1. Open the destination workspace in Pirlo.
2. In the Collections sidebar, choose **⋯ → Import collection…**. Select **Bruno / OpenCollection**, then click **Import**.
3. Select the collection's root folder. You can also drop that folder into the Pirlo window.

## What carries over

Pirlo recreates the collection with its requests and folder structure. It adds environments from the source collection's `environments/` folder to the current workspace.

Supported headers, authentication, and scripts at collection and folder level become [defaults](/docs/guides/collection-defaults/). See [Bruno import details](/docs/guides/import-export/bruno/) for how collection, folder, and request variables are mapped.

## Verify the import

Select an imported environment and check the variables and credentials used by a request you send often. Pirlo copies script source, so review any `bru.*` calls and replace them with equivalents from the [Pirlo scripting API](/docs/reference/scripting-api/). Then [verify the imported request](/docs/getting-started/migrating/verify/).
