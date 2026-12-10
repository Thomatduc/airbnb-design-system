---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3zIRLvJOBEKNRr6kmXSZX/Airbnb-UI-Kit--Community-?node-id=519-2842
facts_complete: true
open_questions: 0
---

# Card — revision 2 plan

> Update the Listing Card based on Figma node 519:2842

## 1. Changes requested

1. **Remove heart icon** — Card.Heart subcomponent stays in the API but is not used in Listing Card stories
2. **Large rounded photo container** — Card.Image with rounded corners (12px), no border
3. **Real apartment photos** — Use Unsplash URLs for 6 different cards
4. **Remove outer gray box/border** — Card CSS: remove border, keep subtle shadow
5. **Clean layout** — Title, rating star, and price aligned cleanly under photo

## 2. Files to change

- `src/components/Card/Card.css` — remove border, update image border-radius
- `src/pages/Home.stories.tsx` — update 6 cards with real photos, remove Heart usage
- `src/pages/Listing.stories.tsx` — update cards with real photos, remove Heart usage
- `src/components/Card/Card.stories.tsx` — update stories, remove Heart from DefaultCard play test

## 3. Card CSS changes

```css
.ds-card {
  /* Remove: border: var(--border-width-thin) solid var(--color-border); */
  /* Remove: background: var(--color-surface-raised); */
  /* Keep: border-radius, shadow, padding */
}

.ds-card__image {
  border-radius: var(--radius-lg); /* 12px rounded corners */
  overflow: hidden;
}
```

## 4. Photo URLs (Unsplash — reliable public URLs)

6 different apartment/interior photos:
1. https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600 (modern living room)
2. https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600 (apartment interior)
3. https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600 (bedroom)
4. https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600 (kitchen)
5. https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600 (exterior)
6. https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600 (apartment view)

## 5. Card structure (no Heart)

```tsx
<Card>
  <Card.Image src="..." alt="..." />
  <Card.Info title="..." subtitle="..." dates="..." />
  <Card.Rating value={...} />
  <Card.Price amount="..." unit=" night" />
</Card>
```

## 6. Verification

- Typecheck passes
- ai:check Card passes
- ai:verify Card passes (update play test to not require Heart)
- Visual: 6 cards with real photos, no border, clean layout
