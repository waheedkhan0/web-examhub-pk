---
title: Operators In Ruby — Part 2 MCQs with Explanations
description: Practice high-yield Programming & Software Development MCQs on Operators In Ruby — Part 2 with worked academic solutions for FPSC, PPSC, NTS, NITB, PTS.
subject: programming
subjectName: Programming & Software Development
topic: operators-in-ruby-part-2
topicName: Operators In Ruby — Part 2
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
    question: What is the output of the given code? a="string" b="strings" if(a==b) print ("a and b are same") else print "Not same" end
    options:
      - a and b are same
      - Not same
      - a==b
      - None of the mentioned
    answer: 1
    explanation: In Ruby the == operator compares the values of two strings. Since string and strings are different (the second has an extra s), a == b is false, so the else branch runs and prints Not same.
    keyConcept: Operators In Ruby
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: What is the output of the given code? counter=1 if counter<=5 puts (counter) counter=counter+1
    options:
      - Syntax error
      - 1 2
      - '1'
      - None of the mentioned
    answer: 0
    explanation: A Ruby if statement needs an end keyword to close the block. The snippet opens an if but never closes it, so the interpreter raises a syntax error instead of printing any value. That is why Syntax error is the output.
    keyConcept: Operators In Ruby
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: What will the following code evaluate to? a=9!=10
    options:
      - 'True'
      - 'False'
      - Syntax error
      - None of the mentioned
    answer: 0
    explanation: The expression is a = (9 != 10), and Ruby's != operator returns a boolean value. Since 9 is not equal to 10, the comparison is true and a is assigned the value True.
    keyConcept: Operators In Ruby
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: What will be the output of the given code? boolean_1 = false || -10 > -9 puts boolean_1
    options:
      - 'True'
      - 'False'
      - Error
      - None of the mentioned
    answer: 1
    explanation: 'Evaluate right to left: -10 > -9 is false, because minus ten is less than minus nine. Then false || false is false. So boolean_1 is false and puts prints false. The trap is assuming the || expression must be true; here both operands are false.'
    keyConcept: Operators In Ruby
    testedIn:
      - FPSC
      - PPSC
  - id: 5
    question: What is the output of the given code? counter = 2 while counter < 68 puts counter counter**=2 end
    options:
      - 2 4 16 64
      - 2 4 16
      - 2 4 16 256
      - None of the mentioned
    answer: 1
    explanation: 'Start with counter = 2. The loop prints counter and then squares it: 2 is printed and counter becomes 4; 4 is printed and counter becomes 16; 16 is printed and counter becomes 256. Now 256 is not less than 68, so the loop ends and the output is 2 4 16.'
    keyConcept: Operators In Ruby
    testedIn:
      - FPSC
      - PPSC
---


