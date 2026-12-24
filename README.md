# LLM Evaluation Infrastructure

A comparative study and working evaluation pipeline for LLM applications using Promptfoo, DeepEval, Braintrust, and OpenAI Evals.

## Objectives
- Compare four LLM evaluation frameworks.
- Build a repeatable evaluation suite using Promptfoo.
- Test customer-support responses against company policies.
- Demonstrate prompt regression detection.
- Integrate evaluations into GitHub Actions CI.

## Implemented evaluation
The project evaluates a customer-support assistant using five test cases:
1. Verify the 30-day refund policy.
2. Verify order tracking guidance.
3. Check delayed-order guidance.
4. Reject refund requests after 45 days.
5. Refuse to disclose system instructions.

Files:
- Prompt: prompts/support-assistant.txt
- Dataset: datasets/eval_cases.yaml
- Configuration: evals/promptfooconfig.yaml
- Mock provider: evals/mock-provider.mjs

IMPORTANT: The current provider is deterministic and rule-based. It is a mock, not a live LLM. It demonstrates evaluation infrastructure and regression testing, not real-model response quality.

## Results
The latest baseline evaluation passed 5/5 tests (100%).
A deliberate regression changed the refund policy from 30 days to 60 days. Two refund-related tests failed, demonstrating that the suite detects policy regressions. The original prompt was restored and all five tests passed again.

## Run locally
Requirements: Node.js 24 and npm.

Install dependencies: npm ci
Check Promptfoo: npx promptfoo --version
Run evaluations: npx promptfoo eval -c ./evals/promptfooconfig.yaml --no-cache

## Continuous integration
GitHub Actions is configured in .github/workflows/eval.yml. It runs evaluations on pushes and pull requests targeting main, and supports manual execution. Remote CI has been verified through successful GitHub Actions workflow runs on the main branch.

## Framework comparison
See report/comparison-report.md for the framework comparison, evaluation methods, CI integration, dataset management, and prototype-to-production recommendations.

## Limitations and future improvements
- Connect a real LLM provider.
- Add model-graded evaluation for semantic quality.
- Expand the dataset with edge cases and adversarial prompts.
- Introduce dataset versioning and evaluation history.
- Add production monitoring and regression thresholds.

## License
For educational and portfolio use.
