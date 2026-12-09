# Consumer verdict fixtures

These fixtures test what a consumer reports about a composition, not whether the BOM is valid.
Every `bom.json` here is valid against the 2.0 schema, so the schema test suites cannot tell the cases apart.
They are kept out of the `valid-*` and `invalid-*` files in the parent directory, and those suites do not read this directory.

Each case is a directory with two files:

- `bom.json`: a BOM with one composition that has a `filter`.
- `expected.json`: what a checker must report for that composition. Its shape is in `expected.schema.json`.

## Terms

The specification does not define an evaluator. In these fixtures:

- The **evaluator** runs the `filter.expression` query, as defined in RFC 9535, against the items that `select` identifies.
- The **checker** reads the evaluator's result and reports a verdict for the composition.
- The **harness** runs the case. It configures the evaluator as `expected.json` states, confirms the `precondition` occurred, and then compares the verdict.

## expected.json

| Field | Meaning |
|---|---|
| `description` | What the case tests, in prose. |
| `composition` | JSON Pointer, in `bom.json`, to the composition under test. |
| `evaluator.language` | The query language. Always `RFC 9535`. |
| `evaluator.functions` | The function extensions the evaluator implements. The harness runs the evaluator with exactly this set. |
| `evaluator.budget.filterTests` | The most filter tests the evaluator may perform. A filter test is one evaluation of a filter selector's logical expression against one child of the value it is applied to (RFC 9535, section 2.3.5.2). |
| `precondition` | Present only where evaluation must fail. `failure` is the failure the harness must observe from the evaluator before it compares the verdict. If that failure did not occur, the case fails, whatever the verdict. |
| `precondition.function` | For `unsupported`: the function the evaluator must report as not implemented. |
| `precondition.filterTests` | For `limit-reached`: the number of filter tests the evaluator must have performed when it stopped. |
| `verdict.evaluated` | `true` if the query ran to the end. |
| `verdict.selection` | Present only if `evaluated` is `true`. JSON Pointers, in `bom.json`, to the selected items, in document order. `[]` means the query ran and selected nothing. |
| `verdict.reason` | Present only if `evaluated` is `false`. One of the values below. |
| `verdict.aggregate` | The composition's `aggregate`, reported as the producer's assertion. `verified` is always `false`: running the query does not confirm the producer's claim. |

Reasons:

- `rejected`: the expression does not conform to the RFC 9535 grammar.
- `unsupported`: the expression conforms to the grammar but calls a function that is not in `evaluator.functions`.
- `limit-reached`: the evaluator stopped at `evaluator.budget` before the query finished. A harness without a budget hook may inject an evaluator failure at the same point instead.

Where `evaluated` is `false`, the checker must report that the composition could not be evaluated, and must not report `aggregate` as verified.
A partial selection is not a result. A checker may report partial matches under `diagnostics`, which the harness does not compare.
