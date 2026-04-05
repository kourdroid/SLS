# Data Model: Static Pages Conversion

## Overview
This feature implements 7 static Next.js pages. There are currently no dynamic database entities or Payload CMS collections required for this phase. All content will be hardcoded into the React components as a structural foundation.

## Future Entities (Payload CMS Blockification)
While no entities are created now, the component architecture is being designed to support the following future Payload collections and blocks:

1. **Pages** (Collection)
   - `title`: Text
   - `slug`: Text (unique)
   - `layout`: Blocks array

2. **HeroBlock** 
   - `heading`: Text
   - `subheading`: Text
   - `backgroundImage`: Media
   - `ctaButtons`: Array (label, url, variant)

3. **FeatureGridBlock**
   - `features`: Array (title, description, icon)

4. **ContactFormBlock**
   - `endpoint`: Text
   - `successMessage`: Text 

*(Note: These will be implemented in a subsequent feature branch after the static layouts are approved.)*
