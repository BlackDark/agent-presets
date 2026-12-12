# Go Report Card

Go Report Card is not a preset: no badge, no CI check, no self-hosted instance.

## Why this is out of scope

The public service is sunset. [goreportcard.com](https://goreportcard.com/) is a shutdown notice, and the project is archived. A badge or a workflow that calls it would point at a dead grader.

The checks from that report that this stack still wants are already the Go verify line: `gofmt`, `go vet`, and `go test`, run through `mise run check`.

Self-hosting the old grader keeps an unmaintained linter set. That is a worse tool than the verify line already specified.

A stricter local Go linter is a different request. Rejecting Go Report Card does not decide that.

## Prior requests

- #28: "Should we add go report?"
