# Changelog

## [1.7.0](https://github.com/BlackDark/agent-presets/compare/v1.6.0...v1.7.0) (2027-01-01)


### Features

* lint.yml always checks the snippet's check step, so unadopted repos turn red ([#102](https://github.com/BlackDark/agent-presets/issues/102)) (@BlackDark) ([06906a0](https://github.com/BlackDark/agent-presets/commit/06906a02bfe11a806e2c88aa9f411af413df9a0c))
* **snippets:** pin lint.yml v1.6.0 and turn on the strict gate ([#100](https://github.com/BlackDark/agent-presets/issues/100)) (@BlackDark) ([a7ff75b](https://github.com/BlackDark/agent-presets/commit/a7ff75b4df93795dca61193e58874fb17ceec51e))

## [1.6.0](https://github.com/BlackDark/agent-presets/compare/v1.5.0...v1.6.0) (2026-12-31)


### Features

* **ci:** same check step in every repo, decisions only in changes ([#95](https://github.com/BlackDark/agent-presets/issues/95)) (@BlackDark) ([a3fcb40](https://github.com/BlackDark/agent-presets/commit/a3fcb40511d4ff0b55ce685618e482c25bb0261b))

## [1.5.0](https://github.com/BlackDark/agent-presets/compare/v1.4.1...v1.5.0) (2026-12-30)


### Features

* **ci:** make the check gate fail when a selected area did not run ([#92](https://github.com/BlackDark/agent-presets/issues/92)) (@BlackDark) ([be9f0b1](https://github.com/BlackDark/agent-presets/commit/be9f0b11cb9401549e0d657b2eac1cb87b2f082f))

## [1.4.1](https://github.com/BlackDark/agent-presets/compare/v1.4.0...v1.4.1) (2026-12-28)


### Bug Fixes

* **ci:** install renovate validator with aws-sdk overrides ([#90](https://github.com/BlackDark/agent-presets/issues/90)) (@BlackDark) ([62cdb90](https://github.com/BlackDark/agent-presets/commit/62cdb9043d0ec3710fd65a327b2731411ca86dbf))

## [1.4.0](https://github.com/BlackDark/agent-presets/compare/v1.3.0...v1.4.0) (2026-12-28)


### Features

* **ci:** add runs-on input to the lint workflow ([#89](https://github.com/BlackDark/agent-presets/issues/89)) (@BlackDark) ([611bfef](https://github.com/BlackDark/agent-presets/commit/611bfefef690f8718c1ecd45b6236def838868bc))
* **ci:** run lint tools only on paths they audit ([#86](https://github.com/BlackDark/agent-presets/issues/86)) (@BlackDark) ([e8f5c75](https://github.com/BlackDark/agent-presets/commit/e8f5c75436f3c5f32fb59c9900c9ea122e9b81b5))
* **snippets:** describe single-runner image builds for Go (@BlackDark) ([c1fca0c](https://github.com/BlackDark/agent-presets/commit/c1fca0c113be292ff8c461f99f9c8205cb35f61a))
* **snippets:** run slow tests once per release (@BlackDark) ([6991dec](https://github.com/BlackDark/agent-presets/commit/6991dec50b232b60a82d819033f26496315e8bda))


### Bug Fixes

* **deps:** update dependency renovate to v45.51.2 ([#84](https://github.com/BlackDark/agent-presets/issues/84)) ([@renovate](https://github.com/renovate)[bot]) ([e3237ae](https://github.com/BlackDark/agent-presets/commit/e3237ae9cfb1bd9a2b1842545890c16830f19747))

## [1.3.0](https://github.com/BlackDark/agent-presets/compare/v1.2.0...v1.3.0) (2026-12-26)


### Features

* **skills:** align write-for-agents with load budgets and reference links (@BlackDark) ([79f962a](https://github.com/BlackDark/agent-presets/commit/79f962a33f90dd89ea55c7a146707ff8f54bcd50))
* **snippets:** credit commit authors in the changelog ([@claude](https://github.com/claude)) ([9f593e2](https://github.com/BlackDark/agent-presets/commit/9f593e22b75e47f2d50d5446f6993318427a092a))
* **stack:** add Phosphor as the icon alternative to Lucide ([#76](https://github.com/BlackDark/agent-presets/issues/76)) (@BlackDark) ([9d9dbb2](https://github.com/BlackDark/agent-presets/commit/9d9dbb24657a2323b84895d5cad4d1be33465ca0))
* **templates:** add DESIGN template and tighten review and CodeRabbit rules (@BlackDark) ([e2a61f3](https://github.com/BlackDark/agent-presets/commit/e2a61f3e49c428ca91409cc352950279d68059dc))

## [1.2.0](https://github.com/BlackDark/agent-presets/compare/v1.1.0...v1.2.0) (2026-12-22)


### Features

* **stack:** decide per repo which commit types release ([b54237f](https://github.com/BlackDark/agent-presets/commit/b54237fa4b3649372cff54a1d92c6542a7df1d8a))
* **stack:** generate OpenAPI clients with Orval ([#71](https://github.com/BlackDark/agent-presets/issues/71)) ([1fb682e](https://github.com/BlackDark/agent-presets/commit/1fb682ec36297e3039a15168c3df3e07f1a901a5))


### Bug Fixes

* **stack:** name the subject reverts need to release ([6ea1876](https://github.com/BlackDark/agent-presets/commit/6ea18765f1fcf8f50a2b236f8bb6f705a80b290b))

## [1.1.0](https://github.com/BlackDark/agent-presets/compare/v1.0.0...v1.1.0) (2026-12-22)


### Features

* **stack:** add auth branch with passkey rules ([#8](https://github.com/BlackDark/agent-presets/issues/8)) ([d2025e8](https://github.com/BlackDark/agent-presets/commit/d2025e8d3c51adad78bf7c91862bb0cbe996f4e2))
* **stack:** add embedded Rust branch for ESP32 firmware ([#11](https://github.com/BlackDark/agent-presets/issues/11)) ([bc042b6](https://github.com/BlackDark/agent-presets/commit/bc042b68046516c035d9a968e05fc1e4d39ad203))


### Bug Fixes

* **skills:** quote write-for-agents description ([f4f5f61](https://github.com/BlackDark/agent-presets/commit/f4f5f61058082d58cf3cfd7ded1f1625747e94b4))
* **snippets:** keep the version check in the release-please variant ([940fc40](https://github.com/BlackDark/agent-presets/commit/940fc40e7f9de2e6253e038ceee4effa77b793f4))
* **snippets:** tag images correctly when release-please calls docker-release ([b360a11](https://github.com/BlackDark/agent-presets/commit/b360a115522a7fa85108f94b13ea3a8897ca4272))

## 1.0.0 (2026-12-12)


### Features

* **ci:** add release-please ([#52](https://github.com/BlackDark/agent-presets/issues/52)) ([17c8a28](https://github.com/BlackDark/agent-presets/commit/17c8a280682f6a0ebeda191e6858de2a8db00866))
