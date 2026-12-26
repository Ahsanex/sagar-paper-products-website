# Sagar Paper Products

A responsive, static stationery catalogue with an animated Sagar Stationers introduction, six product covers and a WhatsApp order enquiry form.

## Open the site

Open `index.html` in a browser. Keep `styles.css`, `app.js` and the `assets` folder beside it. The site works without a build step.

## Edit the collection

In `app.js`, update the entries in `registers`. Put new cover images in `assets` and set each entry's `image` to its filename. The slideshow and collection cards are generated from the same list.

The included covers come from the supplied Sagar Stationers website folder. The red cover has been cropped to remove its black margins.

## Order enquiries

The form asks for the customer's name, address, requirements and preferred delivery date. The customer selects one of the two Sagar WhatsApp numbers, then reviews and sends the prefilled message in WhatsApp. The site does not store orders or send messages automatically.

To change the contacts, update the numbers in `index.html` and the corresponding select values. Use international digits without spaces in the values.

## Publish

Upload the contents of this folder to a static website host. Keep the folder structure intact. The site has no server or build dependency.
