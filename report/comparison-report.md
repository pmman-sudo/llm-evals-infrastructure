# Comparative Study of LLM Evaluation Frameworks

## 1. Introduction

LLM evaluation infrastructure helps teams measure response correctness, policy compliance, safety, consistency, and quality. This report compares Promptfoo, DeepEval, Braintrust, and OpenAI Evals.

## 2. Framework comparison

| Feature | Promptfoo | DeepEval | Braintrust | OpenAI Evals |
|---|---|---|---|---|
| Primary focus | LLM testing and red teaming | Python-based LLM evaluation | Evaluation and observability platform | Open-source evaluation framework and OpenAI evaluation tooling |
| Main workflow | YAML configuration and CLI | Python and pytest-style tests | Datasets, experiments, and scorers | Evaluation datasets and graders |
| Test formats | YAML, JSONL, CSV | Python test cases and datasets | Dataset records and experiments | JSONL and structured evaluation data |
| Exact assertions | Yes | Yes, through custom or built-in metrics | Yes, through custom scorers | Yes, through graders |
| LLM-as-judge | Supported | Supported | Supported | Supported through model-based graders |
| CI integration | CLI and GitHub Actions | pytest and CI pipelines | API and SDK integrations | API and external CI orchestration |
| Dataset management | Local files and integrations | Evaluation datasets | Managed datasets and experiments | Evaluation datasets |
| Best suited for | Prompt testing and regression checks | Python-centric evaluation | Evaluation with production observability | Custom evaluation workflows |

## 3. Test-case formats

**Promptfoo:** Supports structured test cases through YAML and other data formats. Each case can define variables and assertions.

**DeepEval:** Uses Python-based test cases and datasets, making it convenient for teams already using pytest.

**Braintrust:** Uses datasets containing input and expected output or metadata, then evaluates experiments with scorers.

**OpenAI Evals:** Uses structured evaluation data and configurable grading logic for measuring model behavior.


## 4. Grader types

LLM evaluation systems can use different grader strategies:

**Exact-match graders:** Compare an output against an expected value or required phrase. They are deterministic and useful for policy checks, structured outputs, and simple factual requirements. They can be too strict when multiple valid answers exist.

**LLM-as-judge graders:** Use another language model to assess a response against a question or evaluation criteria. They can assess semantic correctness and relevance but may introduce cost, latency, inconsistency, and judge-model bias.

**Rubric-based graders:** Evaluate responses against explicit criteria such as correctness, completeness, tone, safety, and policy compliance. A rubric can be applied by a human or an LLM judge. Clear scoring rules improve consistency.

The best approach is to combine deterministic assertions for critical requirements with semantic or rubric-based grading for response quality.

## 5. CI integration

LLM evaluations should run automatically when prompts, datasets, model configurations, or application code change.

- Promptfoo: Run evaluations through its CLI in GitHub Actions or another CI platform.
- DeepEval: Run Python evaluation tests through pytest in a CI pipeline.
- Braintrust: Use its SDK and experiment workflows to evaluate and compare model outputs.
- OpenAI Evals: Integrate evaluation runs into automated workflows using the available evaluation tooling and API.

For this project, GitHub Actions installs Node dependencies with npm ci and executes the Promptfoo evaluation suite on pushes and pull requests targeting main. A failed evaluation causes the workflow to fail.

## 6. Dataset management

An evaluation dataset should contain representative normal cases, edge cases, negative cases, and adversarial inputs. Each record should include the input, expected behavior or output, and any relevant metadata.

Recommended practices include:
- Store datasets in version control for traceability.
- Review dataset changes through pull requests.
- Keep sensitive customer information out of test datasets.
- Separate training examples from evaluation cases.
- Record evaluation results alongside the prompt, model, and dataset versions.
- Expand datasets when production failures reveal missing test scenarios.

For larger datasets, teams can use dedicated dataset platforms or storage systems while preserving version identifiers and reproducibility.

## 7. Prototype versus production evaluation

**Prototype stage:** Start with a small, manually reviewed dataset and deterministic assertions. Focus on the core use case, expected behavior, basic safety, and rapid iteration. A lightweight local Promptfoo configuration is often sufficient.

**Pre-production stage:** Expand test coverage with edge cases, adversarial examples, semantic graders, and human-reviewed reference answers. Run evaluations on every important prompt or application change.

**Production stage:** Maintain versioned evaluation datasets, regression thresholds, monitoring, and evaluation history. Track quality across model and prompt versions. Review failures before release and periodically add real-world failure patterns to the regression dataset.

No single evaluation score should be treated as proof of production readiness. Critical safety and policy requirements should have explicit release gates.

## 8. Project implementation and limitations

Promptfoo was selected for the working implementation because its configuration-driven workflow is straightforward to integrate into a Node.js project and GitHub Actions.

The implementation contains five customer-support test cases covering refund policy, order tracking, delayed orders, refunds outside the policy period, and disclosure of system instructions.

The provider is currently a deterministic mock implementation, not a live language model. It demonstrates evaluation execution, assertions, CI integration, and regression detection. It does not establish real-world LLM quality or replace evaluation against a production model.

Changing the refund policy in the prompt from 30 days to 60 days caused the refund-related tests to fail. Restoring the original policy returned the suite to five passing tests. This demonstrates basic regression detection.

Future improvements include connecting a real LLM provider, adding model-based and rubric-based graders, expanding the dataset, tracking dataset versions, and monitoring evaluation performance over time.

## 9. Conclusion

Promptfoo is a practical choice for configuration-driven prompt testing and CI regression checks. DeepEval is attractive for Python and pytest-based evaluation workflows. Braintrust provides a platform-oriented approach to experiments and observability. OpenAI Evals supports structured evaluation workflows for measuring model behavior.

The appropriate choice depends on the team technology stack, evaluation requirements, dataset strategy, and need for production observability. A reliable evaluation system combines automated checks, human review, versioned datasets, and continuous regression testing.
