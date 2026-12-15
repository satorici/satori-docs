
# Executions

In Satori, an execution happens when your test includes a specific element that triggers an action. Here, an "element" refers to any component of the test that initiates a command or process. For example:

```yml
echo_stdout:
- echo 'Hello World'
```

Commands defined in your Playbook will be executed automatically within a shell environment. For clarity and to ensure proper execution, you can enclose commands in quotes.

```yml
echo_file:
- "echo 'Hello World' > file"
```

## Inputs in Executions

[Inputs](inputs.md) allow you to define parameters that can be used dynamically during the execution of your tests. 

```yml
salute:
- - "Hello"
  - "Bye"

echo_salute:
  assertStdoutEqual: "Hello World"
  run:
  - echo '${{salute}} World'
```

Example:

![inputs on executions](img/execution_1.png)

In this example:
- The output "Hello World" is expected for the input "Hello" and will result in a pass.
- Other combinations of inputs, such as "Bye World", will not match "Hello World", leading to a fail.
For more details on how assertions work, please refer to the [asserts](asserts.md) section.

## Parallel execution

By default every command runs after the previous one finishes. `setParallel: true` runs them at the same time:

- **In a test**, the test's commands and their input combinations start together. With an input of 50 hosts, the 50 commands run at once.
- **On local runs** (`satori-v2 local` and the MCP `run_local`), consecutive tests that have `setParallel` also run at the same time as each other. A test inherits the setting from its parents, so `setParallel: true` at the root of the playbook runs every test at once:

```yml
setParallel: true

lint:
  ruff_check:
    setSeverity: 4
    run:
    - ruff check --output-format=json .
types:
  pyrefly:
    assertReturnCode: 0
    setSeverity: 3
    run:
    - pyrefly check
unit:
  pytest:
    assertReturnCode: 0
    setSeverity: 2
    run:
    - pytest -q
```

The run takes as long as the slowest check instead of the sum of all of them, and each test keeps its own asserts, severity, output and findings. Results are reported in the playbook's order.

Some tests still wait for the ones before them:

- A test without `setParallel` runs alone, after the tests before it and before the tests after it.
- An `install` test always runs alone, so dependencies are in place before the checks start.
- A test that reads the output of an earlier test (<code v-pre>${{test.build.stdout}}</code>) runs after that test.

Running tests at the same time is only safe when they do not depend on each other: keep `setParallel` off for tests that rely on the order they run in, such as one that creates something and another that deletes it.
