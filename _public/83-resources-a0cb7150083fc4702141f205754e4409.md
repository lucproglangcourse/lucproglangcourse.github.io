(appendix-resources)=
# Appendix: Resources

:::{note}
Paradigm-specific resources are listed in the corresponding chapters' "References" or "Further reading" sections. This appendix collects all resources in one place for easy reference.

*URLs were verified in early 2026; search by title if a link is no longer active.*
:::

## Key resources

```{include} keyresources.md
```

## Code examples

The code examples for this course are hosted in the [course GitHub organization](https://github.com/lucproglangcourse). (The non-Scala ones are much less likely to change.)

The recommended process for exploring an example is to fork it into
your own GitHub account. Please create [issues](https://guides.github.com/features/issues) and/or submit [pull
requests](https://help.github.com/articles/using-pull-requests) with improvements or corrections.

**It is important for you to receive notifications of changes to the key examples.**

- The best way to achieve this is to receive notifications through your GitHub account by watching and/or starring the repositories of interest directly.

## Recommended/supplementary texts

- **Scala for the Impatient, Second Edition**
  *By: Cay S. Horstmann*
  Publisher: Addison-Wesley Professional
  Pub. Date: December 15, 2016
  [available free on Safari](https://learning.oreilly.com/library/view/scala-for-the/9780134540627)
- **Basics of Compiler Design**
  *By: Torben Mogensen*
  [available online (2024 revision)](http://hjemmesider.diku.dk/~torbenm/Basics/)
- **Learning Concurrent Programming in Scala**
  *By: Aleksandar Prokopec*
  Publisher: Packt Publishing
  Pub. Date: November 28, 2014
  [available free on Safari](https://learning.oreilly.com/library/view/learning-concurrent-programming/9781783281411)
- **Seven Concurrency Models in Seven Weeks**
  *By: Paul Butcher*
  Publisher: Pragmatic Bookshelf
  Pub. Date: June 30, 2014
  [available free on Safari](https://learning.oreilly.com/library/view/seven-concurrency-models/9781941222737)

## Additional texts on Scala

- **Hands-On Scala**
  *By: Li Haoyi*
  [Book website](https://www.handsonscala.com/) ·
  [Chapters 1–5 available free](https://www.handsonscala.com/hands-on-scala-programming-compact-sample.pdf)
- **Programming in Scala, Fifth Edition**
  *By: Martin Odersky; Lex Spoon; Bill Venners*
  Publisher: Artima Press
  Pub. Date: June 2021
  [Artima publisher page](https://www.artima.com/shop/programming_in_scala_5ed)
- **Programming Scala, 3rd Edition**
  *By Dean Wampler*
  Publisher: O'Reilly Media, Inc.
  Pub. Date: June 2021
  [available free on Safari](https://learning.oreilly.com/library/view/programming-scala-3rd/9781492077886/)
- **Scala Cookbook, 2nd Edition**
  *By: Alvin Alexander*
  Publisher: O'Reilly Media, Inc.
  Pub. Date: August 2021
  [available free on Safari](https://learning.oreilly.com/library/view/scala-cookbook-2nd/9781492051534)
  [companion site](https://alvinalexander.com/scala/)
- **Scala Test-Driven Development**
  *By: Gaurav Sood*
  Publisher: Packt Publishing
  Pub. Date: October 27, 2016
  [available free on Safari](https://learning.oreilly.com/library/view/scala-test-driven-development/9781786464675)
- **Functional Programming in Scala** (advanced)
  *By: Paul Chiusano and Rúnar Bjarnason*
  Foreword by Martin Odersky
  Publisher: Manning Publications
  Pub. Date: August 2014
  [available free on Safari](https://learning.oreilly.com/library/view/functional-programming-in/9781617290657)

## Online Scala resources

:::{note}
This course targets **Scala 3.9.0 LTS**. Start with the official Scala 3 documentation below; older Scala 2 resources are grouped separately at the end of this list because their syntax and tooling assumptions may differ.
:::

### Current Scala 3 resources

- [Scala 3 Book](https://docs.scala-lang.org/scala3/book/) — primary introductory guide to Scala 3
- [Scala 3 Documentation & Language Reference](https://docs.scala-lang.org/scala3/) — official guides, tour, and reference
- [Scala 3 API Documentation](https://www.scala-lang.org/api/current/) — standard library Scaladoc
- [Scala CLI Documentation](https://scala-cli.virtuslab.org/) — directives (`//> using`) and single-file workflows built into the unified `scala` command
- [Scala Style Guide](https://docs.scala-lang.org/style/) — naming, formatting, and idiomatic style conventions
- [MUnit Documentation](https://scalameta.org/munit/) — primary unit and property-based testing library used in the course
- [SIGCSE Scala Workshop](https://scalaworkshop.cs.luc.edu/) — hands-on Scala exercises
- [Scala Cookbook](https://scalacookbook.com/) — practical recipes for common tasks
- [Cats Documentation](https://typelevel.org/cats/) and [Cats Cheat Sheet](https://typelevel.org/cats/cheatsheet.html) — typeclass abstractions (`Functor`, `Monoid`, `Monad`, etc.) for Scala (advanced)
- [parboiled2 parser generator](https://github.com/sirthias/parboiled2)

### Historical Scala 2 tutorials (syntax may differ from Scala 3)

- [Scala Exercises by 47 Degrees](https://www.scala-exercises.org) *(largely Scala 2.13)*
- [The Neophyte's Guide to Scala](https://danielwestheide.com/scala/neophytes.html) *(Scala 2)*
- [Twitter Scala School](https://twitter.github.io/scala_school/) *(Scala 2)*
- [A Scala Tutorial for Java programmers](https://www.scala-lang.org/docu/files/ScalaTutorial.pdf) *(Scala 2, 2006; prefer the official Scala 3 Book)*
- [Scala resources from an Applied Text Analysis course](http://ata-s12.utcompling.com/links) *(Scala 2)*

## Resources on program representation and interpretation

- [Compiler design tutorial](http://www.tutorialspoint.com/compiler_design/compiler_design_tutorial.pdf)
- [Abstract syntax tree](https://en.wikipedia.org/wiki/Abstract_syntax_tree)
- [Regular expressions](https://en.wikipedia.org/wiki/Regular_expression)
- [Context-free grammars (CFGs)](https://en.wikipedia.org/wiki/Context-free_grammar)
- [Extended BNF](https://en.wikipedia.org/wiki/Extended_Backus%E2%80%93Naur_Form)
- [Parser generators](https://en.wikipedia.org/wiki/Compiler-compiler)
- [Parser combinators](https://en.wikipedia.org/wiki/Parser_combinator)
- [Parsing expression grammars (PEGs)](https://en.wikipedia.org/wiki/Parsing_expression_grammar)
- [Interpreters](<https://en.wikipedia.org/wiki/Interpreter_(computing)>)

## Other resources

- [Bruce MacLennan's own summary of his programming language design principles](https://web.eecs.utk.edu/~bmaclenn/Classes/365/principles.html)
- [Seven languages in seven weeks](http://pragprog.com/book/btlang/seven-languages-in-seven-weeks)
- [10 programming languages that could shake up IT](http://www.infoworld.com/d/application-development/10-programming-languages-could-shake-it-181548)
- [7 programming languages on the rise](http://www.infoworld.com/d/developer-world/7-programming-languages-the-rise-620)
- *Growing a Language* by Guy Steele: [video](https://www.youtube.com/watch?v=_ahvzDzKdB0) [PDF](http://www.cs.virginia.edu/~evans/cs655/readings/steele.pdf)
- *Origami Programming* by Jeremy Gibbons: [PDF](http://www.cs.ox.ac.uk/publications/publication2335-abstract.html)
- *On Understanding Types, Data Abstraction, and Polymorphism* by
  Cardelli and Wegner [PDF](http://lucacardelli.name/papers/onunderstanding.a4.pdf)
- [Learn You a Haskell for Great Good!](http://learnyouahaskell.com/chapters)
- **Masterminds of Programming, 1st Edition**
  *By: Federico Biancuzzi; Shane Warden*
  Publisher: O'Reilly Media, Inc.
  Pub. Date: March 27, 2009
  [available on O'Reilly Learning](https://learning.oreilly.com/library/view/masterminds-of-programming/9780596801670/)
- **Programming Language Pragmatics** (3rd ed.)
  *By: Michael L. Scott*
  Pub date: Mar 23, 2009
  Elsevier Science & Technology
  [companion site](http://www.cs.rochester.edu/~scott/pragmatics)
- **Functional Thinking**
  *By: Neal Ford*
  Publisher: O'Reilly Media, Inc.
  Pub. Date: July 10, 2014
  [available free on Safari](https://learning.oreilly.com/library/view/functional-thinking/9781449365509)
- **Real World Haskell**
  *By: Bryan O'Sullivan, Don Stewart, and John Goerzen*
  Publisher: O'Reilly Media.
  Pub. Date: November 2008
  [available online for free](http://book.realworldhaskell.org/read)
- **Haskell: The Craft of Functional Programming (3rd Edition)**
  *By: Simon Thompson*
  Publisher Addison-Wesley Professional
  Pub. Date: 2012
  [online companion site](http://www.haskellcraft.com/craft3e)
