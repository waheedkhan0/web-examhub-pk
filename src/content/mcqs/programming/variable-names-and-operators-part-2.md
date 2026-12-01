---
title: Variable Names And Operators — Part 2 MCQs with Explanations
description: Practice high-yield Programming & Software Development MCQs on Variable Names And Operators — Part 2 with worked academic solutions for FPSC, PPSC, NTS, NITB, PTS.
subject: programming
subjectName: Programming & Software Development
topic: variable-names-and-operators-part-2
topicName: Variable Names And Operators — Part 2
author: ExamHub Academic Editorial Board
updatedDate: '2026-10-14'
difficulty: Exam-Level
targetExams:
  - FPSC
  - PPSC
  - NTS
  - NITB
  - PTS
questions:
  - id: 1
    question: What is the order of precedence in python? i) Parentheses ii) Exponential iii) Multiplication iv) Division v) Addition vi) Subtraction
    options:
      - i, ii, iii, iv, v, vi
      - ii, i, iii, iv, v, vi
      - ii, i, iv, iii, v, vi
      - i, ii, iii, iv, vi, v
    answer: 0
    explanation: 'Python evaluates expressions in a fixed precedence order: parentheses first, then the exponential operator, then multiplication and division (left to right), and finally addition and subtraction (left to right). So the correct order is i, ii, iii, iv, v, vi.'
    keyConcept: Variable Names And Operators
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: Mathematical operations can be performed on a string.
    options:
      - 'True'
      - 'False'
    answer: 1
    explanation: Strings in Python are sequences of characters, not numbers. Arithmetic operators such as +, -, *, and / cannot be applied to strings (repeating a string with an integer, e.g. 'ab' * 3, is the only allowed combination), so the statement is False.
    keyConcept: Variable Names And Operators
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: Which one of the following has the highest precedence in the expression?
    options:
      - Exponential
      - Addition
      - Multiplication
      - Parentheses
    answer: 3
    explanation: 'Parentheses have the highest precedence of all the operators listed: whatever is inside them is evaluated first, before exponentiation, multiplication, or addition. That is why (2 + 3) * 4 gives 20 while 2 + 3 * 4 gives 14.'
    keyConcept: Variable Names And Operators
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: Which one of these is floor division?
    options:
      - /
      - //
      - '%'
      - None of the mentioned
    answer: 1
    explanation: 'The // operator in Python performs floor (integer) division: it divides and then rounds the result down to the nearest integer. For example, 7 // 2 is 3 and -7 // 2 is -4 (rounding toward negative infinity), unlike / which would give 3.5.'
    keyConcept: Variable Names And Operators
    testedIn:
      - FPSC
      - PPSC
  - id: 5
    question: Which of the following is an invalid statement?
    options:
      - abc = 1,000,000
      - a b c = 1000 2000 3000
      - a,b,c = 1000, 2000, 3000
      - a_b_c = 1,000,000
    answer: 1
    explanation: 'Python identifiers (variable names) cannot contain spaces. So a b c = 1000 2000 3000 is a syntax error. The other options are valid: comma-separated names on the left are tuple unpacking, and abc and a_b_c are legal identifiers.'
    keyConcept: Variable Names And Operators
    testedIn:
      - FPSC
      - PPSC
---


