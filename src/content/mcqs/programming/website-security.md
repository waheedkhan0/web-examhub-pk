---
title: Website Security MCQs with Explanations
description: Practice high-yield Programming & Software Development MCQs on Website Security with worked academic solutions for FPSC, PPSC, NTS, NITB, PTS.
subject: programming
subjectName: Programming & Software Development
topic: website-security
topicName: Website Security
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
    question: Which one of the following statements should be used to disable just the fopen(), and file() functions?
    options:
      - disable_functions = fopen(), file()
      - disable_functions = fopen, file
      - functions_disable = fopen(), file()
      - functions_disable = fopen, file
    answer: 1
    explanation: PHP's disable_functions directive takes a comma-separated list of function names without parentheses. So to disable only fopen() and file(), set disable_functions = fopen, file. Including the parentheses, as option A shows, is incorrect syntax for this directive.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: Which one of the following statements should be used to disable the use of two classes administrator and janitor?
    options:
      - disable_classes = “administrator, janitor”
      - disable_classes = class administrator, class janitor
      - disable_classes = class “administrator”, class “janitor”
      - disable_class = class “administrator”, class “janitor”
    answer: 0
    explanation: There may be classes inside the libraries that you’d rather not make available. You can prevent the use of these classes with the disable_classes directive.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: What is the default value of max_execution_time directive? This directive specifies how many seconds a script can execute before being terminated.
    options:
      - '10'
      - '20'
      - '30'
      - '40'
    answer: 2
    explanation: This can be useful to prevent users’ scripts from consuming too much CPU time. If max_execution_time is set to 0, no time limit will be set.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: The memory_limit is only applicable if _______ is enabled when you configure PHP. Fill in the blank.
    options:
      - –enable-limit
      - '-enable-memory-limit'
      - –enable-memory-limit
      - '-memory-limit'
    answer: 2
    explanation: The memory_limit directive, which caps how much memory a script may use, is only compiled into PHP if the -enable-memory-limit configure flag is passed when PHP is built. Without that compile-time flag the directive has no effect at all.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 5
    question: Which Apache directive outputs Apache’s server version, server name, port and compile-in modules?
    options:
      - ServerSignature
      - ServerName
      - ServerDetails
      - ServerInfo
    answer: 0
    explanation: The ServerSignature Apache directive controls the string appended to server-generated documents and error pages, reporting the server version, server name, and port (and in some versions the compile-in modules). Output such as Apache/2.2.11 (Ubuntu) Server at localhost Port 80 is exactly what it produces.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 6
    question: Which directive determines which degree of server details is provided if the ServerSignature directive is enabled?
    options:
      - ServerAddons
      - ServerExtra
      - ServerTokens
      - ServerDetails
    answer: 2
    explanation: 'Six options are available: Full, Major, Minimal, Minior, OS, and Prod. If it is set to Full ‘Apache/2.2.11 (Ubuntu) PHP/5.3.2 Server’ will be displayed.'
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 7
    question: Which directive should we disable to obscure the fact that PHP is being used on our server?
    options:
      - show_php
      - expose_php
      - print_php
      - info_php
    answer: 1
    explanation: 'Using the expose_php directive we can prevent PHP version details from being appended on our web server signature. When expose_php is disabled, the server signature will look like: Apache/2.2.11 (Ubuntu) Server.'
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 8
    question: Say I want to change the extension of a PHP file, which of the following statements should I edit to change from .php to .html in the httpd.conf file?
    options:
      - AddType application/x-httpd-php .php
      - AddType application/x-httpd-php .asp
      - AddType application/x-httpd-asp .php
      - AddType application/x-httpd-asp .asp
    answer: 0
    explanation: The AddType directive in httpd.conf maps a MIME type to a file extension. To make the server treat a .html file as a PHP script you edit the line that binds application/x-httpd-php and change its extension from .php to .html. This is a security-oriented technique for hiding the scripting extension.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: The developers of PHP deprecated the safe mode feature as of which PHP version.
    options:
      - PHP 5.1.0
      - PHP 5.2.0
      - PHP 5.3.0
      - PHP 5.3.1
    answer: 2
    explanation: This happened because safe mode often creates many problems as it resolves, largely due to the need for enterprise applications to use many of the features safe mode disables.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
  - id: 10
    question: Suppose all web material is located within the directory /home/www. To prevent users from viewing and manipulating files such as /etc/password, which one of the following statements should you use?
    options:
      - open_dir = “/home/www/”
      - open_dir = /home/www/
      - open_basedir = /home/www/
      - open_basedir = “/home/www/”
    answer: 3
    explanation: PHP's open_basedir directive restricts the files the PHP process can access to a set of specified directories. Setting open_basedir = /home/www/ prevents scripts from reading files outside that tree, such as /etc/passwd, which is why it is the right statement here.
    keyConcept: Website Security
    testedIn:
      - FPSC
      - PPSC
---


