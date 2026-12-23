(appendix-software)=
# Appendix: Course Software

You can choose either or both of the following options.

## Cloud-based development environment

This option is recommended if you have any problems with your local setup or if you prefer a basic cloud-based setup.

### Pros

- consistent, cloud-based environment
- out-of-the-box integration with GitHub

### Cons

- requires good network connection
- might lack some code completion features
- free plan might be underresourced (CPUs, RAM, disk space, etc.)
- lack of integration with external GUI-based tools
- won't support GUI or mobile development out of the box

### Zero-install option: Scastie

```{index}
single: ! Scastie
```

Scastie is an interactive playground for Scala with support for Scala 3 and sbt (Scala Build Tool) configuration.
It allows you to save code snippets to your GitHub account, which you can access later.
It is not suitable for working on full-fledged Scala projects, however.

To launch, visit [Scastie](https://scastie.scala-lang.org).
Be sure to

- choose target **Scala 3** and **Scala 3.9.0 LTS** (or the matching Scala 3.9.x LTS release available in Scastie)

- add the following `scalacOptions` under build settings:

  ```scala
  "-Yexplicit-nulls",
  "-language:strictEquality"
  ```

#### GitHub Codespaces (recommended)

```{index}
single: ! GitHub Codespaces
```

GitHub Codespaces is a cloud-based, containerized development environment based on Visual Studio Code running on Ubuntu LTS and closely integrated with GitHub.

To use Codespaces,

- Log in using your GitHub account and navigate to the desired repository.
- Look for the blue "Code" button and open the drop-down menu.
- Select the Codespaces tab.
- Create a new Codespace for this repo or open an existing one already linked to this repo.
- You can also find your existing codespaces on your [GitHub Codespaces dashboard](https://github.com/codespaces).

For more information, consult the [GitHub Codespaces documentation](https://docs.github.com/en/codespaces).

For Scala development with Codespaces,

- For each new codespace, using the installed [SDKMAN!](https://sdkman.io), install **Scala 3.9.0** (`sdk install scala 3.9.0`) and [sbt](https://www.scala-sbt.org/1.x/docs/Installing-sbt-on-Linux.html)
  (unless the project devcontainer is already configured to install them automatically).
- The VS Code Scala and Metals extensions seem to get installed automatically; otherwise you can install them manually along with any other desired extensions.
- Now you should be able to work on the project by using the hamburger menu in the top left corner to open a terminal and following the instructions in the included README.
- Sometimes Codespaces loses changes made to the workspace itself, such as installing packages via `sdk`.
  For example, it might no longer find `sbt`.
  In these cases, simply rerun `sdk install sbt` and `sdk install java`.
- The [Live Preview](https://marketplace.visualstudio.com/items?itemName=ms-vscode.live-server) extension is recommended for opening HTML files directly within Codespaces.

## Locally installed development environment

This option will give you an advanced development environment with code completion, type info, etc.

### Pros

- provides powerful capabilities, including code completion
- does not require network connection once installed

### Cons

- might be slow on older machines
- need to maintain on each machine you use
- it can be challenging to match the versions of the various packages

### Required packages

- [Java 21 or newer JDK](https://adoptium.net/) (Java 25 LTS release recommended)

- [Scala 3.9.0 LTS](https://www.scala-lang.org/download/) (includes the unified `scala` CLI runner for single-file scripts and REPL sessions)

- [Git](https://git-scm.com/) distributed version control system (usually preinstalled on macOS and Linux)

  - recommended installation option on Windows: *Use Git and optional UNIX tools from the Windows Command Prompt*
  - optional on any platform, especially when not using IntelliJ IDEA: a [GUI-based Git client](https://git-scm.com/downloads/guis)

- [sbt](https://www.scala-sbt.org/1.x/docs/Setup.html) Scala build tool (use slash syntax such as `sbt "Test / console"` consistently)

- [VisualVM](https://visualvm.github.io/) visual heap profiling tool

- *macOS and Linux users are strongly encouraged to use* [SDKMAN!](https://sdkman.io/) *to manage their Java, Scala 3.9.0, sbt, VisualVM, and other command-line development tools.*

- Windows users are strongly encouraged to use [WSL](https://docs.microsoft.com/en-us/windows/wsl/install) (Windows Subsystem for Linux) to run a Linux environment on their Windows machines and then install SDKMAN! and the other command-line tools there.

### Choices of development environments

- [IntelliJ IDEA CE](https://www.jetbrains.com/idea/download/) integrated development environment (recommended)

  - check specific prerequisite details for your platform
  - for the following steps, make sure you have no projects open and are looking at the welcome window as in the attached screenshot
  - *Scala plugin installation (current IntelliJ IDEA):* Go to **File > Settings** (Windows/Linux) or **IntelliJ IDEA > Preferences** (macOS), open the **Plugins** tab, search for "Scala" in the **Marketplace**, click **Install**, and restart IntelliJ IDEA. Alternatively, IntelliJ IDEA will automatically prompt you to install the Scala plugin when you first open a `.scala` or `build.sbt` file.
  - *JDK configuration*: IntelliJ IDEA > Configure > Project Defaults > Project Structure > Platform Settings > SDKs > + > JDK > navigate to the installation directory of your most recent JDK > OK

- [Visual Studio Code](https://code.visualstudio.com/) alternative based on your preference and/or experience

  - it should offer to install Scala support when you open a Scala project folder for the first time
  - [discussion of IDEA vs VS Code for Scala development](https://stackoverflow.com/a/61156424)

- conventional text editor

  - Emacs
  - vim
  - etc.

## sbt optional plugins

This section applies to all uses of sbt, whether cloud-based or on the local command line.

These are useful additional sbt plugins; see the [sbt plugin documentation](https://www.scala-sbt.org/1.x/docs/Using-Plugins.html) for per-project and global installation. Many of the example projects already come with one or more of these plugins (especially the first two).

- [sbt-native-packager](https://github.com/sbt/sbt-native-packager): creates a script for running your app outside sbt
- [sbt-scoverage](https://github.com/scoverage/sbt-scoverage): uses Scoverage to produce a test code coverage report
- [sbt-updates](https://github.com/rtimush/sbt-updates): checks central repos for dependency updates
- [sbt-scalafmt](https://github.com/scalameta/sbt-scalafmt): automatic source code formatting using [Scalafmt](https://scalameta.org/scalafmt/)
- [WartRemover](https://github.com/wartremover/wartremover): code linting tool (static checker)

## Scala tooling reference

Use this reference when running the examples or developing your own console application. The [imperative chapter](20-imperative.md) focuses on the loops and their behavior rather than configuring the tools.

(software-running-scala)=
### Running and packaging Scala code

```{index}
single: Scala; command-line execution
```

Start `scala` to evaluate expressions and definitions interactively. For example, enter `def f(x: Int): Int = x + 2` and then `f(3)` to see `5`. To run a single file as a command-line program, define an `@main` entry point. Save this example as `echoArgs.scala`:

```scala
//> using scala 3.9.0
@main def echoArgs(args: String*): Unit =
  for arg <- args do println(arg)
```

Run `scala run echoArgs.scala -- hello world` to print each argument on a separate line. The `--` separates the runner's options from arguments to the program. Single-file programs can declare external libraries with `//> using dep` directives.

```{index}
single: sbt
```

In an sbt project, `sbt run` runs the application, `sbt "run hello world"` supplies arguments, and `sbt "runMain my.pkg.Main hello world"` selects an entry point by name. Use `sbt console` to explore your project's code and dependencies, or `sbt "Test / console"` to include the test scope. `sbt "~test"` reruns tests when sources change. In an IDE, use a run configuration to supply arguments.

For a launcher that runs without sbt, enable `JavaAppPackaging` in `build.sbt` after installing [sbt-native-packager](https://github.com/sbt/sbt-native-packager) in `project/plugins.sbt`. Run `sbt stage` and look for the launcher under `target/universal/stage/bin/`.

(software-testing-scala)=
### Testing and coverage

```{index}
single: MUnit
single: testing; unit
single: ! testing; example-based
single: testing; property-based
single: ScalaCheck
```

Use [MUnit](https://scalameta.org/munit/) for the course's unit tests and run them with `sbt test`. An example-based test checks one chosen input and expected result. A property-based test instead states a rule that should hold for every valid input: for example, joining two lists should give a list whose length is the sum of their lengths. [ScalaCheck](https://scalacheck.org/) generates many inputs to look for a counterexample; passing those checks is not a proof. To use it within MUnit, add `munit-scalacheck`. You may encounter JUnit, ScalaTest, or specs2 in other projects, but you do not need them for these exercises.

```{index}
single: testing; end-to-end
single: command-line application; testing
```

For an end-to-end check, feed a small fixture into the program and compare standard output with the expected text using `diff`. Use this to check behavior at the application boundary, such as output format or argument handling. Test the underlying logic directly so a formatting change does not invalidate all your tests.

```{index}
single: code coverage
single: Scoverage
```

With [sbt-scoverage](https://github.com/scoverage/sbt-scoverage) installed, run `sbt clean coverage test coverageReport`. Open `target/scala-*/scoverage-report/index.html` (replace `*` with the generated Scala version directory). Drill down to a class to see which statements or branches ran. Coverage helps identify untested paths; it does not tell you whether the tests checked the right results.

```{image} images/ScoverageOverview.png
:alt: Scoverage report overview showing statement and branch coverage.
```

(software-command-line-tools)=
### Command-line application tools

```{index}
single: pipeline; shell
single: pipe operator; shell
single: redirection; shell input/output
```

In a Unix-like shell, try `printf 'hello\nworld\n' | wc -l` to pass one program's output to another program's input. Use `< input.txt` to read from a file, `> output.txt` to replace a file with standard output, or `>> output.txt` to append. Standard error stays separate unless you redirect it as well. In a Unix-like terminal, Ctrl-D at an empty prompt signals end of input; an empty line entered with Return is still data.

```{index}
single: command-line application; argument validation
single: command-line application; argument parsing
```

In Scala, `sys.env` provides environment settings; command-line arguments arrive separately. For one positional option, validate the argument count, the numeric conversion, and the allowed range. For several named options, [mainargs](https://github.com/com-lihaoyi/mainargs) can handle conversion, defaults, and `--help` text. The sliding-window application's capacity is an option; the words it processes are input data.

For an interactive app that needs an editable prompt or history, see [JLine](https://github.com/jline/jline3). Keep terminal features separate from the batch path: file and pipe input can use `scala.io.Source.stdin.getLines()` without an interactive prompt.

When looking for a library, start with a curated directory such as [Awesome Scala](https://github.com/lauris/awesome-scala). Check the documentation and maintenance activity, verify compatibility with the project's Scala version, and weigh added dependencies and known security issues against what the library saves you from implementing.

(software-logging-progress)=
### Logging and progress

```{index}
single: logging
```

For a small CLI, an occasional message to standard error can be enough. For a larger application, [log4s](https://github.com/Log4s/log4s) provides a Scala wrapper for SLF4J; an SLF4J backend controls which levels are shown and where messages go. With `slf4j-simple`, for example, set `org.slf4j.simpleLogger.defaultLogLevel = debug` in `src/main/resources/simplelogger.properties` to include debug messages. Keep those messages out of the standard-output data stream.

For a long-running job with no known total, report a running count to standard error every fixed number of items. If the total is known, [ProgressBar](https://github.com/ctongfei/progressbar) can display progress toward completion; see the [Monte Carlo example](https://github.com/LoyolaChicagoBooks/introds-scala-examples/blob/main/montecarlo-scala/GenerateDarts.scala#L28). Do not consume an input iterator just to find its length: that would leave the processing loop with no items.

## GitHub

[GitHub](https://github.com) is a provider of hosted Git repositories, which emphasizes community and collaboration. For this reason, we use it to host our course examples.

- Create a GitHub account if you don't already have one.
- Get the [GitHub Student Developer Pack](https://education.github.com/pack/join) using your official `@luc.edu` address. This gives you access to GitHub Copilot (free for verified students), additional CI/CD minutes, and a range of third-party developer tools at no cost. See the [current benefit list](https://education.github.com/pack) for up-to-date details, as benefits change regularly.
- Find and follow a few practitioners you respect. For example, see [Konstantin Läufer's GitHub following list](https://github.com/klaeufer?tab=following). You'll probably recognize a number of them.
- Review the [GitHub guide to contributing to open source](https://opensource.guide/how-to-contribute/) to understand the community-based development process.
- For credit toward class participation, create some meaningful [GitHub issues](https://guides.github.com/features/issues) and/or [GitHub pull requests](https://help.github.com/articles/using-pull-requests) for one or more of our [course examples](https://github.com/lucproglangcourse). (Make sure to navigate to the original repos as these forks do not have their own issue trackers). These can be functional or nonfunctional enhancements, requests for clarification, etc.
- To enhance your visibility in the professional community, start doing the same for some open-source projects you are interested in.

You may find both of these cheat sheets useful:

- [GitHub](https://education.github.com/git-cheat-sheet-education.pdf)
- [GitLab](https://about.gitlab.com/images/press/git-cheat-sheet.pdf) (includes useful diagrams)

## Remote participation

When class is held remotely (e.g., due to weather emergencies or other circumstances), participation will use the video conferencing tool specified on the course syllabus. Keep that tool updated for security and privacy reasons.

## Troubleshooting

Common setup issues and their solutions:

**sbt not found after reopening a Codespace**

: Codespace workspaces can lose installed packages between sessions. Reinstall with:

  ```bash
  source "$HOME/.sdkman/bin/sdkman-init.sh"
  sdk install sbt
  sdk install java 25.0.5.1+2-tem  # or whichever version your project requires
  ```

**Metals (VS Code Scala extension) not importing the project**

: Delete the Metals and Bloop caches and reimport:

  ```bash
  rm -rf .metals/ .bloop/ project/project/ project/target/
  # Then: VS Code command palette → Metals: Import build
  ```

**Java version mismatch**

: Check that `java -version` matches the Java version expected by your `build.sbt`. If not:

  ```bash
  sdk list java          # see available versions
  sdk use java 25.0.5.1+2-tem
  ```

**sbt downloads dependencies slowly on first run**

: This is normal: sbt resolves and downloads all project dependencies from Maven Central on the first build. Subsequent builds use a local cache (`~/.ivy2` and `~/.sbt`).
