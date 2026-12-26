# Mini Billy product catalog

Open **index.html** in a browser. Search, filter by shop or category, select products and choose **Download JSON**. The offline browser opens individual images in a separate tab so you can save them. The local server supports direct WebP downloads.

## Use in Mini Billy

- For one product, open **Add Product → Product catalog**. Choose a product, edit the suggested details and save. A barcode scanned before opening the catalog stays on the form.
- For a batch, open **More → Import products → Product catalog**. Select products and review the count before confirming. The normal plan limits apply. New items start with zero stock. Names already in the shop are skipped, including archived products.
- In either picker, use **JSON** to open the downloaded selection or the full catalog. Mini Billy resolves IDs against the latest catalog available on the device. The file selects templates. It cannot replace prices, download arbitrary URLs or introduce unknown products.

These are sample items and illustrative AI-generated images. Review prices, costs, units and packaging before use. Catalog IDs are not retail barcodes.

## Local JSON API

With Node.js 18 or newer, run `node catalog.mjs`. Open [the browser](http://127.0.0.1:4173/) or request JSON.

| GET path | Result |
| --- | --- |
| /catalog.json | Full catalog |
| /api/products?shop=grocery | One shop |
| /api/products?shop=mobile&q=phone | Search names and categories within a shop |
| /api/products?category=Tablets | Exact category |
| /api/products?id=grocery%2Fbasmati-rice-1kg | Single product in the same envelope |

Repeat an ID parameter to select multiple items. Filters combine across fields. Each result contains version, currency, shops and items. Resolve each image path relative to the server root. Monetary values are integer minor units in LKR. Mini Billy applies its sample currency conversion when loading the templates.

The server listens on loopback only. Set PORT to choose another port. No external service or credentials are required.

## Maintain the catalog

Edit **catalog.json**, retain stable IDs and store WebP images under the shop and category directories. Run `node catalog.mjs --build` to validate the source and regenerate **catalog.js** for offline use.

Mini Billy fetches [catalog.json](https://raw.githubusercontent.com/musabibnusiraj/mini-billy-catalog/main/catalog.json) and downloads WebP images on demand. Keep existing image paths stable for sample shops. Publish images before adding their IDs to the JSON. Use whole LKR amounts expressed in minor units. Keep each file under 1 MiB and images at most 2048 pixels on either side.

For phone and tablet product tiles, export from the original image as WebP with a maximum long edge of 288 px. Keep the aspect ratio and avoid enlarging smaller images. Start at quality 80 and increase it if fine details or lettering become hard to read. Avoid repeatedly recompressing existing WebP files.

A first download requires internet access. When used, catalog data refreshes after one hour and images after seven days. If refresh fails, the app uses the last valid copy. Saving or importing a product copies the selected photo into the shop's own storage. Updates to the public catalog leave saved products unchanged.

## Previews

The screenshots folder contains product sheets and light and dark Flutter renders for each shop. Use the products-all and sell-all files for full-length views. The catalog.csv file pairs every item name with its relative WebP path.
