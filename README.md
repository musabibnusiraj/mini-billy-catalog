# Mini Billy product catalog

Open **index.html** in a browser. Search, filter by shop or category, select products and choose **Download JSON**. The offline browser opens individual images in a separate tab so you can save them. The local server supports direct WebP downloads.

## Use in Mini Billy

- For one product, open **Add Product → Product catalog**. Choose a product, edit the suggested details and save. A barcode scanned before opening the catalog stays on the form.
- For a batch, open **More → Import products → Product catalog**. Select products and review the count before confirming. The normal plan limits apply. New items start with zero stock. Names already in the shop are skipped, including archived products.
- In either picker, use **JSON** to open the downloaded selection or the full catalog. Mini Billy resolves IDs against its bundled snapshot. The file selects templates. It cannot replace prices, download arbitrary URLs or introduce unknown products. Update the bundled snapshot before distributing new IDs.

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

To refresh Mini Billy, mirror catalog.json and its image paths into assets/sample_products. Register new asset directories in pubspec.yaml and update sample_shop.dart for changes to starter shops. Run `flutter test test/product_catalog_test.dart` before shipping the app. The app works offline with its bundled snapshot.

## Previews

The screenshots folder contains product sheets and light and dark Flutter renders for each shop. Use the products-all and sell-all files for full-length views. The catalog.csv file pairs every item name with its relative WebP path.
