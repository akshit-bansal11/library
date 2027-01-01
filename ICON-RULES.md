# Icon rules

How every icon in this library is made. An icon that breaks a rule is not finished. If a rule and an old drawing disagree, the drawing changes.

## 1. What it shows

1. It looks like the real thing, drawn flat in our style. A stranger names it in one second, without the label. A rabbit that could be a bird is wrong.
2. Use the real parts in their real number and place: a volleyball has a volleyball's seams, a bicycle has a diamond frame.
3. One object, one idea. No part is added only to fill space or to make a style look different.
4. Draw it ourselves. Nothing is copied from another icon set.
5. Logos keep the brand's true shape, redrawn in our styles. Never a simpler stand-in. Skip a logo only if it is about 90% the same as an icon we have.

## 2. Lines

6. **A line that meets another line ends exactly on that line's centre.** It does not stop short and it does not come out on the other side.
7. **Nothing sticks out of the outline.** Seams, stripes and folds end on the outline, never past it.
8. A line that does not meet anything stays clearly away: at least 1 unit of empty space in the line style. Almost touching is always wrong.
9. Lines that cross run clean through each other. Lines that meet in one point share exactly that point.
10. Parts that touch overlap a little, so no hairline shows between them.
11. One weight per style: thin 1, line 1.5, bold 2.5. No line in an icon is thicker or thinner than the rest.
12. Rounded has round ends and corners. Sharp has flat ends and pointed corners. It is the same drawing in both.

## 3. Solid

13. Inner lines become grooves of one width, 1.1 to 1.2 units.
14. **Grooves that cross or meet are one clean cut.** No black spots, squares or leftover pieces where they meet.
15. **A groove that reaches the outline cuts right through it.** One that ends inside stops at least 1.5 units before the outline.
16. No island, sliver or spike smaller than 1 unit.

## 4. Duo

17. The soft part is one natural half or part of the object: the body, the back, the left side. The strong part is the detail or the front.
18. Duo looks different from normal in all four weights, and the soft part is always visible.
19. A strong part that lies on a soft part must still show in solid normal. There it gets a hole or a gap around it.

## 5. Size and room

20. Grid 24 by 24. The drawing fills 2 to 22. No ink lies outside 1 to 23.
21. It is centred by eye, and icons of one family have the same size and the same view.
22. In bold nothing clogs: every opening stays at least 1 unit wide. If it does not fit, bold leaves out the smallest detail, never the shape.
23. It is readable at 16 pixels.

## 6. Families

24. A family is complete: all planets, all zodiac signs, all fruits that people know.
25. Arrows of each type exist in all 8 directions, and also reversed (line first, then the head).
26. Refresh, sort and swap exist flipped as well.
27. Related icons stand together on the page under one heading.

## 7. Files

28. Every icon has all 16 styles: thin, line, bold, solid; rounded, sharp; normal, duo. Plus `<name>.svg`.
29. SVG only. Still pictures, no animation, no third tone.
30. Colour comes from `currentColor`.
31. No private data, no secrets and no original brand files in the repo.

## 8. Before an icon goes in

Look at the large picture of all 16 styles and answer each question with yes:

- [ ] Would a stranger name it in one second?
- [ ] Does every line end exactly on the line it meets, or stay clearly away?
- [ ] Does nothing stick out of the outline?
- [ ] Are all crossings in solid clean, and do grooves run through to the edge?
- [ ] Is bold open and readable?
- [ ] Are normal and duo different, with every part visible in both?
- [ ] Do rounded and sharp show the same drawing?

Rules 6, 7, 8, 14 and 15 are also measured by the build, which names every icon that breaks them.
