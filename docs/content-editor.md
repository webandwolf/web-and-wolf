# Content editor guide

## Publishing model

Homepage, services, and legal pages support drafts. Use Preview/Save Draft while editing and Publish only when the public result is ready. Scheduled publishing is enabled. Site Settings changes are immediate and should be reviewed carefully.

The site layout is intentionally fixed. Editors can change copy, owned media, links, order, visibility, alt text, posters, and focal position. Editors cannot add arbitrary section types, remove theme/accessibility controls, or recombine presentation components.

## Homepage

- Keep hero headline lines short. The schema caps each art-directed line at 23 characters.
- Placement controls which hero lane receives an image. Multiple items in one lane stack using the existing React behavior.
- Object fit and object position tune the initial crop; they do not edit the source file.
- What We Do sequence order is the animation order. Use consistently sized imagery and preview rapid changes for photosensitivity.
- Industry rows run left to right in the exact Admin order.
- Process heading is split into prefix, emphasized word, and suffix so the designed italic emphasis remains controlled.
- Visibility controls hide only the designed section they belong to.

## Services

- Number is presentation text such as `01`; Order is numeric sorting.
- Slugs are stable identifiers. Avoid changing a published slug unless code or links are also updated.
- Gallery order is the service backdrop order. One item produces a still image/video; multiple items cycle in order.
- Publish the service and keep Visible enabled for public display.

## Media and accessibility

- Upload files to Media; do not paste third-party CDN URLs.
- Title is an editor-friendly asset name. Alternative text is required and must describe the useful visual information in context.
- Do not start alt text with “image of.” Keep it concise and factual.
- Use the focal picker plus Object Position for important crops. Verify desktop and mobile.
- Videos should be muted/loop-safe for these interactions and should have a representative poster image.
- Width, height, MIME type, and generated sizes come from Payload upload metadata.

## Legal pages

- Keep the slugs `privacy` and `tos`; the frontend routes depend on them.
- Use structured headings, paragraphs, lists, links, and bold text in the rich-text editor.
- Update Effective Date when the policy materially changes.
- Legal changes require appropriate legal review; the CMS does not supply one.

## Site settings

- Navigation order is the Admin order. Keep the designed list compact.
- Consultation URL may be a normal URL or `mailto:` link.
- Social links use the controlled platform list; Instagram receives the designed icon.
- Keep the canonical Site URL free of a path and update it before production.
- Default SEO is the fallback for non-home routes. Upload an owned social image.

## Safe review checklist

After important edits, verify desktop/mobile, both themes, the navbar over scrolled content, keyboard focus, reduced motion, the draggable hero, What We Do pause/resume, service close/scroll lock, ticker order, direct legal routes, title/description/canonical metadata, and missing-alt validation.
