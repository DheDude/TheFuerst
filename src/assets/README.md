# Brand & Drop Assets — The Fürst

Drop the original SVG files here (byte-perfect from the uploads). Expected layout:

```
src/assets/
  brand/
    logo.svg        # emblem / crest  (from "Logo Vector.svg")
    wordmark.svg    # "the fürst" lettering (from "thefürst.svg")
  drops/
    moon-fern.svg
    iron-bloom.svg
    velvet-hour.svg
    noir-virelle.svg   # the 4 symbols from "4 FAVS vektor transp.svg", individually
```

## Brand palette (extracted from the logo)
- Cream / canvas:   #F8F6EC  (logo background)
- Forest green:     #26422B  (wordmark)
- Sage / emblem:    #48534B  (logo emblem)
- Ink (near-black): #11120D  (drop symbols)

Transparent backgrounds. Consider normalizing fills to `currentColor` so each
asset tints per context (e.g. cream on a green header, green on cream).

The 4-drop symbols arrived combined in one SVG; upload them as 4 separate files
(or ask to split) so each Drop card can reference its own symbol.
