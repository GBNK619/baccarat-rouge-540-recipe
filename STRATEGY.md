# Strategy

The brief asks for an original inspired-by home recipe built from the public
note list, judged on whether a careful home perfumer could actually mix and
wear it. So the entry is written as a working formula, not an essay: every
material is named with a drop count, the mixing order runs top to base the way
a blender would work, and the concentrate is built at a strength that dilutes
cleanly to a wearable parfum concentration in a standard small bottle.

The spine of the scent is handled knowingly. Saffron and jasmine carry the
opening, amberwood and an ambergris accord form the warm heart, and the base
leans on ambroxan with fir balsam, cedarwood, a sugar-cane accord and a touch
of oakmoss for the sweet woody dry-down. Proportions keep the loud materials
(saffron, oakmoss) small and let the diffusive ones (jasmine, ambroxan) do the
projection, which is what makes this style of scent read as airy rather than
heavy.

Practical finish matters to the judge, so the recipe closes with the parts a
first-time blender needs: a two-week dark maceration with daily shaking, a
short rest after dilution, filtering before bottling, how many sprays to wear
and where, how it behaves in heat, and how to store the bottle. Safety is
stated plainly: patch-test on skin first, treat the alcohol as flammable, mix
with ventilation, keep the finished scent cool, dark and upright.

The program itself is deliberately boring: it writes the fixed recipe text to
the output directory as UTF-8, validates the length against the gate, and
reads the file back to confirm it matches before exiting.

## Validation

Ran main.ts twice from a foreign working directory; output byte-identical, 606 characters, within the 1-1000 gate.
