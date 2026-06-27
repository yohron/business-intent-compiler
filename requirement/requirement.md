business-intent-compiler 企画設計書

1. Repository Name

business-intent-compiler

2. Tagline

Compile business intent into agent-executable context.

日本語では、

ビジネス意図を、AIエージェントが実装可能なコンテキストへ変換する。

3. One-line Concept

business-intent-compiler は、RFP、議事録、業務要望、PdMメモ、ユーザー課題などの曖昧なビジネス意図を、AI coding agent がシステム実装に使える構造化コンテキストへ変換するためのオープンソースフレームワークである。

4. 背景

AI coding agent の進化により、コード生成・リファクタ・テスト作成・バグ修正・PR作成の多くは自動化されつつある。

しかし、現実の企業開発では、単に「作って」と指示しても良いシステムはできない。なぜなら、実装前に必要な以下の情報が曖昧なまま残るからである。

* 誰のためのシステムか
* 何の業務課題を解くのか
* どの画面が必要か
* どのデータを扱うのか
* 誰が何を操作できるのか
* どこまでがスコープか
* 何をもって完成とみなすのか
* 品質・セキュリティ・運用上の制約は何か
* AI agent に何を任せ、何を固定すべきか

非エンジニアは、ビジネス上の意図や課題は語れるが、AI agent が実装可能な粒度で、UI、CRUD、データ、権限、受入条件まで整理することは難しい。

一方で、実装フェーズを細かく harness 化しすぎると、AI agent の探索能力を潰し、UI/UXやリポジトリ適合性が悪化する可能性がある。

したがって、重要なのは「実装を細かく指示すること」ではなく、実装前のビジネス意図を、AI agent が理解・実装・検証できる中間成果物に変換することである。

5. 中心仮説

このリポジトリの中心仮説は以下である。

AI agent 時代の開発では、実装手順を人間が細かく指定するよりも、ビジネス意図・ユーザー課題・業務フロー・データ・権限・成功条件を構造化し、実装は goal-first に agent へ委任する方が高品質な成果物を得やすい。

つまり、

Business Intent
  ↓
Agent-executable Context
  ↓
Goal-first Coding Agent
  ↓
Working System

という開発フローを標準化する。

6. 何を作るリポジトリか

business-intent-compiler は、以下を提供する。

1. ビジネス要望を構造化するための入力テンプレート
2. RFP・議事録・業務要望から中間成果物を生成するプロンプト群
3. AI agent に渡す agent-executable context の標準スキーマ
4. 生成された中間成果物のサンプル
5. Codex / Claude Code / GitHub Copilot agent 等に渡す goal prompt テンプレート
6. 受入条件・品質ゲート・リスク一覧を生成する仕組み
7. サンプル業務要件から実装可能コンテキストまでのデモ
8. 将来的にはCLIツールとしての変換実行

7. このリポジトリが解く課題

7.1 非エンジニアの意図が実装可能な粒度にならない

非エンジニアは以下のように依頼しがちである。

顧客管理をいい感じに作りたい。
問い合わせ対応を効率化したい。
申請フローを自動化したい。
RFPに沿った管理画面を作りたい。

しかし、AI agent が実装するには、より具体的な構造が必要である。

User
Goal
Business Flow
Entity
Action
Screen
Permission
Acceptance Criteria
Non-goals
Risk

この変換を harness 化する。

7.2 実装harnessが過剰制約になる

実装フェーズで以下のように細かく指定しすぎると、agent の判断力を潰す可能性がある。

src/components/UserTable.tsx を作る
一覧・詳細・作成・編集画面をそれぞれ作る
この順番でAPIを実装する
このUIレイアウトにする

実際には、agent は既存リポジトリを読み、設計・UIパターン・命名・テスト構成に合わせて実装した方がよい。

したがって、このリポジトリは「実装詳細を固定する」のではなく、実装判断に必要な文脈を整備する。

7.3 生成物の品質評価が曖昧になる

AI agent が生成したシステムは、「動いた」だけでは不十分である。

必要なのは、

* 要件を満たしたか
* 受入条件を満たしたか
* 権限設計が正しいか
* UIが業務フローに合っているか
* スコープ外の機能を勝手に作っていないか
* RFP条項と実装が対応しているか
* 未解決リスクが明示されているか

を評価できることである。

このリポジトリは、実装前の context に評価基準を埋め込む。

8. Target Users

Primary Users

* AI agent を使って業務システムを作りたいPM
* 非エンジニアからの要望を実装可能な仕様に変換したいAIエンジニア
* RFPや業務要件からプロトタイプを高速生成したいITコンサル
* 社内AI活用を標準化したいDX推進担当
* Codex / Claude Code / Copilot agent を業務開発に使いたい開発組織

Secondary Users

* AI-nativeな開発プロセスを研究する人
* Context Engineeringに関心がある開発者
* Agentic SDLCを導入したい企業
* プロンプトエンジニアリングを実務プロセスに拡張したい人

9. Core Value Proposition

このリポジトリの価値は、単なるプロンプト集ではない。

非エンジニアの曖昧なビジネス意図を、AI agent が実装できる中間表現に変換する標準を提供することである。

特に以下の価値を提供する。

9.1 実装前の曖昧さを減らす

RFPや業務要望から、実装に必要な構造を抽出する。

9.2 AI agent の自由度を残す

実装手順を細かく縛らず、目的・制約・成功条件を渡すことで、agent の設計能力を活かす。

9.3 非エンジニアでも使える

画面、CRUD、権限、データモデルなどの観点を harness が補完するため、非エンジニアでも実装可能な context を生成できる。

9.4 評価可能な成果物にする

Acceptance Criteria、Risk、Quality Gates、Traceability を生成することで、agent の成果物を評価しやすくする。

9.5 企業導入しやすい

RFP、官公庁案件、大企業の業務システム、社内DXなど、実務文脈に耐える構造を持つ。

10. Design Principle

Principle 1: Do not over-constrain implementation

実装詳細は固定しすぎない。
固定するのは目的、制約、成功条件、禁止事項である。

Principle 2: Compile intent, not instructions

このリポジトリは、実装命令を作るものではない。
ビジネス意図を agent が解釈可能な context に変換するものである。

Principle 3: Context is the new specification

AI agent 時代の仕様書は、人間だけが読む文書ではなく、agent が実行するための context である。

Principle 4: Evaluation must be designed before implementation

品質評価は実装後に考えるのではなく、実装前の context に埋め込む。

Principle 5: Human owns intent, agent owns implementation exploration

人間は「何を実現したいか」と「何を成功とするか」を定義する。
agent は「どう実装するか」を探索する。

11. Main Output: Agent-executable Context

このリポジトリの主要アウトプットは、以下のような構造化コンテキストである。

project:
  name:
  summary:
  source_type:
  source_text:
business_intent:
  goal:
  background:
  business_value:
  success_definition:
users:
  - role:
    description:
    goals:
    pain_points:
workflows:
  - name:
    trigger:
    steps:
    expected_outcome:
entities:
  - name:
    description:
    fields:
      - name:
        type:
        required:
        description:
    relationships:
actions:
  - actor:
    action:
    target_entity:
    conditions:
    expected_result:
screens:
  - name:
    purpose:
    primary_user:
    key_information:
    primary_actions:
    empty_state:
    error_state:
permissions:
  - role:
    can_view:
    can_create:
    can_update:
    can_delete:
    can_approve:
    restrictions:
acceptance_criteria:
  - id:
    description:
    verification_method:
    priority:
non_functional_requirements:
  security:
  performance:
  availability:
  accessibility:
  audit_log:
  data_retention:
non_goals:
  - description:
risks:
  - risk:
    impact:
    mitigation:
agent_instruction:
  implementation_goal:
  constraints:
  quality_gates:
  final_report_format:

12. Repository Structure

初期版では、以下の構成にする。

business-intent-compiler/
  README.md
  LICENSE
  docs/
    philosophy.md
    design-principles.md
    implementation-harness-antipattern.md
    agent-executable-context.md
    rfp-to-context.md
    examples.md
  schemas/
    agent-executable-context.schema.json
    product-context.schema.json
    acceptance-criteria.schema.json
    permission-matrix.schema.json
  prompts/
    01_intent_extraction.md
    02_business_flow_mapping.md
    03_entity_modeling.md
    04_screen_context_generation.md
    05_permission_matrix_generation.md
    06_acceptance_criteria_generation.md
    07_agent_context_compilation.md
    08_goal_first_implementation_prompt.md
    09_eval_report_prompt.md
  examples/
    simple-crm/
      input.md
      generated-context.yaml
      goal-prompt.md
      expected-output.md
    approval-workflow/
      input.md
      generated-context.yaml
      goal-prompt.md
      expected-output.md
    government-rfp-lite/
      input.md
      compliance-matrix.md
      generated-context.yaml
      goal-prompt.md
      expected-output.md
  cli/
    README.md
    package.json
    src/
      index.ts
      compiler.ts
      validators.ts
      templates.ts
  tests/
    schema-validation.test.ts
    sample-context.test.ts
  assets/
    architecture.png
    workflow.png

13. MVP Scope

最初のMVPでは、完璧なCLIやWeb UIは不要である。

最優先は、思想・スキーマ・プロンプト・サンプルが揃っていることである。

MVPに含めるもの

* README
* 哲学ドキュメント
* agent-executable context のYAMLスキーマ
* 入力テンプレート
* 変換用プロンプト群
* goal-first implementation prompt
* サンプル3件
* 実装harnessを避けるべき理由のドキュメント
* 簡易CLIまたは手動運用手順

MVPに含めないもの

* 完全自動Webアプリ
* 複雑なRFP parser
* すべてのagentへの完全対応
* 高度なUI
* 商用レベルのセキュリティ機能
* 大量のベンチマーク

14. READMEの構成案

READMEは世界向けに英語で書く。

README構成

# business-intent-compiler
Compile business intent into agent-executable context.
## Why this exists
Coding agents are getting better at implementation.
But most business requirements are not agent-executable.
This project provides a standard way to convert business intent,
RFPs, meeting notes, and product ideas into structured context
that coding agents can use to build working systems.
## Core Idea
Do not over-constrain implementation.
Compile intent into context.
Let coding agents explore implementation with goal-first execution.
## Workflow
Business Intent
→ Product Context
→ Agent-executable Context
→ Goal-first Implementation Prompt
→ Working System
## What this repository includes
- Context schema
- Requirement harness prompts
- Goal-first implementation prompts
- Sample RFP-to-context examples
- Acceptance criteria templates
- Permission matrix templates
- Evaluation report templates
## Example
Input:
"We need a CRM for sales reps to understand customer status before meetings."
Output:
- Users
- Workflows
- Entities
- Screens
- Actions
- Permissions
- Acceptance Criteria
- Agent Implementation Context
## Philosophy
Implementation details should not be over-harnessed.
Requirements should be structured.
Implementation should be delegated to coding agents.
## Getting Started
1. Write your business intent in `input.md`
2. Run the compiler or use the prompt chain
3. Generate `agent-context.yaml`
4. Pass the context to your coding agent with the goal prompt
5. Review the implementation using acceptance criteria

15. CLI構想

将来的には、以下のCLIを提供する。

bic compile input.md --out agent-context.yaml
bic validate agent-context.yaml
bic goal agent-context.yaml --agent codex --out goal-prompt.md
bic eval agent-context.yaml implementation-report.md

15.1 compile

入力された業務要望から、構造化コンテキストを生成する。

bic compile examples/simple-crm/input.md --out examples/simple-crm/generated-context.yaml

15.2 validate

生成されたcontextがschemaに合っているか確認する。

bic validate generated-context.yaml

15.3 goal

AI coding agent に渡すgoal promptを生成する。

bic goal generated-context.yaml --agent codex

15.4 eval

実装結果を、受入条件やリスク観点で評価する。

bic eval generated-context.yaml implementation-report.md

16. Prompt Chain

初期版では、以下のプロンプトチェーンを提供する。

Step 1: Intent Extraction

入力文から、目的、背景、ユーザー、業務価値を抽出する。

Step 2: Business Flow Mapping

ユーザーの業務フローを整理する。

Step 3: Entity Modeling

扱うデータと関係性を整理する。

Step 4: Screen Context Generation

必要な画面と各画面の目的を整理する。

Step 5: Permission Matrix Generation

ロールごとの権限を整理する。

Step 6: Acceptance Criteria Generation

受入条件を生成する。

Step 7: Agent Context Compilation

上記を統合し、agent-executable context に変換する。

Step 8: Goal-first Implementation Prompt

coding agent に渡す実装用goal promptを生成する。

Step 9: Evaluation Report

agentの実装結果を評価するためのレポート形式を生成する。

17. Goal-first Implementation Prompt Template

実装フェーズでは、以下のようなテンプレートを標準にする。

# Goal
Read the attached Agent-executable Context and implement the required feature or system in the existing repository.
# Execution Policy
1. First inspect the existing repository structure, UI patterns, data model, and test setup.
2. Infer the best implementation approach based on the existing codebase.
3. Do not overfit to the context structure if the repository has a better established pattern.
4. Implement the smallest coherent vertical slice that satisfies the acceptance criteria.
5. Avoid unnecessary large refactors.
6. Do not add out-of-scope features.
7. Run available type checks, lint checks, and relevant tests.
8. If checks fail, fix the issues and rerun them.
9. At the end, report:
   - what changed
   - which acceptance criteria were satisfied
   - how to verify the implementation
   - unresolved risks or assumptions
# Quality Gates
- The implementation satisfies the acceptance criteria.
- The UI matches the user workflow.
- Permissions and validation are considered.
- Existing tests are not broken.
- The code follows existing repository patterns.
- No unnecessary dependencies are added.
- Remaining risks are explicitly reported.

18. Example Use Case: Simple CRM

Input

営業担当が、商談前に顧客の状況を30秒で把握できる画面を作りたい。
顧客ごとに、直近接触日、商談ステータス、未対応タスク、重要メモ、次回アクションが見える必要がある。
目的は、顧客情報を管理することではなく、次に何をすべきかを素早く判断できること。

Generated Context

business_intent:
  goal: "Help sales reps understand customer status within 30 seconds before a meeting."
  business_value: "Reduce preparation time and improve follow-up quality."
  success_definition: "A sales rep can identify the next action for each customer without opening multiple screens."
users:
  - role: "Sales Rep"
    goals:
      - "Understand customer status quickly"
      - "Identify next action"
      - "Avoid missing important follow-ups"
entities:
  - name: "Customer"
    fields:
      - name: "name"
        type: "string"
        required: true
      - name: "last_contacted_at"
        type: "date"
      - name: "deal_status"
        type: "enum"
      - name: "important_note"
        type: "text"
      - name: "next_action"
        type: "text"
screens:
  - name: "Customer Status Dashboard"
    purpose: "Allow sales reps to scan customer status quickly."
    key_information:
      - "last contact date"
      - "deal status"
      - "open tasks"
      - "important note"
      - "next action"
    primary_actions:
      - "filter by deal status"
      - "update next action"
      - "mark task as completed"
acceptance_criteria:
  - id: "AC-001"
    description: "Sales reps can see customer status and next action in a single view."
    verification_method: "Manual UI check or component test"

19. Differentiation

このリポジトリの差別化は以下である。

19.1 Prompt集ではない

単なるプロンプト集ではなく、AI agent時代の中間表現を設計する。

19.2 Coding agentを作らない

OpenAI、Anthropic、GitHubのcoding agentと競合しない。
むしろ、それらの上流に位置する。

19.3 RFP・業務要件に強い

OSSの多くは開発者向けだが、このrepoはビジネス文書から実装contextへ変換する。

19.4 実装harnessを避ける思想がある

多くのAI開発フレームワークは、agentを細かく制御しようとする。
このrepoは、要件を構造化し、実装はagentに探索させる。

19.5 Enterprise-ready

権限、受入条件、非機能要件、リスク、traceabilityを含むため、企業導入に向く。

20. Success Metrics

GitHub公開後の成功指標は以下。

Community Metrics

* GitHub Stars
* Forks
* Issues
* Pull Requests
* Discussions
* External mentions
* Blog references
* YouTube / podcast mentions

Product Metrics

* サンプル数
* 生成contextのschema準拠率
* agent実装成功率
* 受入条件充足率
* 実装修正回数
* 実装harness方式との比較結果

Personal Branding Metrics

* Context Engineering関連での引用
* Agentic SDLC関連での認知
* 海外記事・newsletterでの紹介
* 登壇依頼
* OSS contributor増加
* 英語圏のAI agent開発者からの反応

21. Roadmap

Phase 0: Concept Packaging

* README作成
* philosophy.md作成
* 基本スキーマ作成
* サンプル1件作成

Phase 1: MVP Release

* prompts一式公開
* examplesを3件作成
* goal-first prompt公開
* schema validation追加
* 英語README整備

Phase 2: CLI Prototype

* bic compile
* bic validate
* bic goal
* bic eval
* npm package化

Phase 3: Benchmark

* 素朴prompt方式
* 実装harness方式
* 要件harness + goal-first方式

を比較するサンプルベンチマークを追加。

Phase 4: Agent Integration

* Codex
* Claude Code
* GitHub Copilot agent
* Cursor
* Devin

などに対応するテンプレートを追加。

Phase 5: Enterprise / Government Templates

* RFP compliance matrix
* Permission matrix
* Audit log requirements
* Accessibility checklist
* Security checklist
* Acceptance test plan

を追加。

22. Public Positioning

このrepoは、以下の主張で出す。

Coding agents are no longer limited by code generation.
They are limited by the quality of context.
The next bottleneck is not implementation.
The next bottleneck is compiling business intent into agent-executable context.

日本語では、

AI coding agentのボトルネックは、もはやコード生成能力だけではない。
本当のボトルネックは、ビジネス意図を実装可能なコンテキストに変換できるかである。

23. Expected Impact

このリポジトリが広がると、以下の変化を起こせる。

* 非エンジニアがAI agentに依頼しやすくなる
* PMやBizDevが実装可能なcontextを作れるようになる
* エンジニアは曖昧な要望の解釈負荷から解放される
* AI agentの実装成功率が上がる
* 受入条件と実装のズレが減る
* RFPからプロトタイプ生成までの時間が短くなる
* Agentic SDLCの上流標準として機能する

24. Repositoryの最初の完成形

最初の公開時点では、以下が揃っていれば十分に強い。

README.md
docs/philosophy.md
docs/implementation-harness-antipattern.md
schemas/agent-executable-context.schema.json
prompts/intent-to-context.md
prompts/context-to-goal.md
examples/simple-crm/
examples/approval-workflow/
examples/government-rfp-lite/

特に重要なのは、READMEで以下を一発で伝えること。

This is not a prompt collection.
This is a framework for compiling business intent into agent-executable context.

25. 最終的な狙い

business-intent-compiler は、高桑宗一郎の代表作となるべきリポジトリである。

狙うポジションは、単なるAIツール作者ではない。

AI agent時代における、要件定義・実装・評価の責任分界点を再設計した人として認知されることである。

このリポジトリは、その思想を世界に示すための最初の旗印である。

26. Summary

business-intent-compiler は、以下の一文に集約される。

Business intent should not be translated into detailed implementation instructions.
It should be compiled into agent-executable context.

日本語では、

ビジネス意図は、詳細な実装指示に変換するのではなく、AIエージェントが実行可能なコンテキストへコンパイルすべきである。