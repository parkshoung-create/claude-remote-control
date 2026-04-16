import { Conversation } from "@/types/conversation";

export const archivedConversations: Conversation[] = [
  {
    id: "conv-001",
    title: "React 컴포넌트 최적화 방법",
    preview:
      "React에서 불필요한 리렌더링을 방지하기 위한 useMemo와 useCallback의 올바른 사용법에 대해...",
    messages: [
      {
        id: "msg-001-1",
        role: "user",
        content:
          "React에서 컴포넌트 리렌더링을 최적화하는 방법이 뭐가 있을까요?",
        timestamp: "2026-03-10T09:00:00Z",
      },
      {
        id: "msg-001-2",
        role: "assistant",
        content:
          "React 컴포넌트 최적화에는 여러 방법이 있습니다. useMemo, useCallback, React.memo 등을 활용할 수 있습니다.",
        timestamp: "2026-03-10T09:00:15Z",
      },
      {
        id: "msg-001-3",
        role: "user",
        content: "useMemo와 useCallback의 차이점을 설명해 주세요.",
        timestamp: "2026-03-10T09:01:00Z",
      },
      {
        id: "msg-001-4",
        role: "assistant",
        content:
          "useMemo는 계산된 값을 메모이제이션하고, useCallback은 함수 자체를 메모이제이션합니다. useMemo는 비용이 큰 연산 결과를 캐싱할 때, useCallback은 자식 컴포넌트에 콜백을 전달할 때 주로 사용됩니다.",
        timestamp: "2026-03-10T09:01:20Z",
      },
    ],
    createdAt: "2026-03-10T09:00:00Z",
    archivedAt: "2026-03-15T14:30:00Z",
    messageCount: 4,
    model: "Claude Sonnet 4.6",
  },
  {
    id: "conv-002",
    title: "Python 비동기 프로그래밍 가이드",
    preview:
      "asyncio를 사용한 비동기 프로그래밍 패턴과 async/await 문법의 기본 사용법에 대해...",
    messages: [
      {
        id: "msg-002-1",
        role: "user",
        content: "Python에서 비동기 프로그래밍은 어떻게 하나요?",
        timestamp: "2026-03-08T15:00:00Z",
      },
      {
        id: "msg-002-2",
        role: "assistant",
        content:
          "Python의 비동기 프로그래밍은 asyncio 모듈과 async/await 문법을 통해 구현합니다. 이를 통해 I/O 바운드 작업의 성능을 크게 향상시킬 수 있습니다.",
        timestamp: "2026-03-08T15:00:20Z",
      },
    ],
    createdAt: "2026-03-08T15:00:00Z",
    archivedAt: "2026-03-12T10:00:00Z",
    messageCount: 6,
    model: "Claude Opus 4.6",
  },
  {
    id: "conv-003",
    title: "Docker 컨테이너 배포 전략",
    preview:
      "Docker Compose와 Kubernetes를 활용한 마이크로서비스 배포 및 오케스트레이션 전략에 대해...",
    messages: [
      {
        id: "msg-003-1",
        role: "user",
        content:
          "Docker를 사용해서 마이크로서비스를 배포하려면 어떤 전략이 좋을까요?",
        timestamp: "2026-03-05T11:00:00Z",
      },
      {
        id: "msg-003-2",
        role: "assistant",
        content:
          "마이크로서비스 배포에는 Docker Compose를 사용한 로컬 개발 환경과 Kubernetes를 사용한 프로덕션 환경이 대표적입니다. 규모에 따라 적절한 도구를 선택하는 것이 중요합니다.",
        timestamp: "2026-03-05T11:00:30Z",
      },
    ],
    createdAt: "2026-03-05T11:00:00Z",
    archivedAt: "2026-03-10T16:45:00Z",
    messageCount: 8,
    model: "Claude Sonnet 4.6",
  },
  {
    id: "conv-004",
    title: "TypeScript 제네릭 심화 학습",
    preview:
      "TypeScript 제네릭의 고급 패턴, 조건부 타입, 매핑된 타입 등 타입 시스템 활용법에 대해...",
    messages: [
      {
        id: "msg-004-1",
        role: "user",
        content: "TypeScript 제네릭에서 조건부 타입은 어떻게 사용하나요?",
        timestamp: "2026-02-28T13:00:00Z",
      },
      {
        id: "msg-004-2",
        role: "assistant",
        content:
          "조건부 타입은 `T extends U ? X : Y` 형태로 사용합니다. 타입 수준에서 조건 분기를 할 수 있어 매우 유연한 타입 정의가 가능합니다.",
        timestamp: "2026-02-28T13:00:25Z",
      },
    ],
    createdAt: "2026-02-28T13:00:00Z",
    archivedAt: "2026-03-08T09:20:00Z",
    messageCount: 10,
    model: "Claude Opus 4.6",
  },
  {
    id: "conv-005",
    title: "SQL 쿼리 성능 튜닝",
    preview:
      "데이터베이스 인덱스 설계와 쿼리 실행 계획 분석을 통한 SQL 성능 최적화 기법에 대해...",
    messages: [
      {
        id: "msg-005-1",
        role: "user",
        content: "SQL 쿼리가 느릴 때 어떻게 최적화해야 하나요?",
        timestamp: "2026-02-25T10:00:00Z",
      },
      {
        id: "msg-005-2",
        role: "assistant",
        content:
          "SQL 쿼리 최적화는 EXPLAIN을 통한 실행 계획 분석부터 시작합니다. 인덱스 설계, 쿼리 리팩토링, 파티셔닝 등 다양한 기법을 상황에 맞게 적용할 수 있습니다.",
        timestamp: "2026-02-25T10:00:30Z",
      },
    ],
    createdAt: "2026-02-25T10:00:00Z",
    archivedAt: "2026-03-05T11:15:00Z",
    messageCount: 12,
    model: "Claude Haiku 4.5",
  },
  {
    id: "conv-006",
    title: "Next.js App Router 마이그레이션",
    preview:
      "Pages Router에서 App Router로의 마이그레이션 과정과 서버 컴포넌트 활용에 대해...",
    messages: [
      {
        id: "msg-006-1",
        role: "user",
        content:
          "Next.js Pages Router에서 App Router로 마이그레이션하려면 어떻게 해야 하나요?",
        timestamp: "2026-02-20T14:00:00Z",
      },
      {
        id: "msg-006-2",
        role: "assistant",
        content:
          "App Router 마이그레이션은 점진적으로 진행하는 것이 좋습니다. app 디렉토리를 생성하고, 페이지를 하나씩 이전하면서 서버 컴포넌트와 클라이언트 컴포넌트를 구분하는 것이 핵심입니다.",
        timestamp: "2026-02-20T14:00:35Z",
      },
    ],
    createdAt: "2026-02-20T14:00:00Z",
    archivedAt: "2026-03-01T08:30:00Z",
    messageCount: 14,
    model: "Claude Sonnet 4.6",
  },
  {
    id: "conv-007",
    title: "Git 브랜치 전략과 워크플로우",
    preview:
      "Git Flow, GitHub Flow, Trunk-based Development 등 다양한 브랜치 전략의 장단점 비교...",
    messages: [
      {
        id: "msg-007-1",
        role: "user",
        content: "팀 프로젝트에서 가장 좋은 Git 브랜치 전략은 뭔가요?",
        timestamp: "2026-02-15T16:00:00Z",
      },
      {
        id: "msg-007-2",
        role: "assistant",
        content:
          "팀 규모와 릴리스 주기에 따라 다릅니다. 소규모 팀에는 GitHub Flow가, 복잡한 릴리스 관리가 필요한 경우 Git Flow가 적합합니다. CI/CD가 잘 갖춰져 있다면 Trunk-based Development도 좋은 선택입니다.",
        timestamp: "2026-02-15T16:00:40Z",
      },
    ],
    createdAt: "2026-02-15T16:00:00Z",
    archivedAt: "2026-02-28T12:00:00Z",
    messageCount: 5,
    model: "Claude Sonnet 4.6",
  },
  {
    id: "conv-008",
    title: "AWS Lambda 서버리스 아키텍처",
    preview:
      "AWS Lambda를 활용한 서버리스 백엔드 구축과 API Gateway 연동 방법에 대해...",
    messages: [
      {
        id: "msg-008-1",
        role: "user",
        content: "AWS Lambda로 REST API를 만들려면 어떻게 해야 하나요?",
        timestamp: "2026-02-10T09:30:00Z",
      },
      {
        id: "msg-008-2",
        role: "assistant",
        content:
          "AWS Lambda와 API Gateway를 조합하면 서버리스 REST API를 구축할 수 있습니다. SAM이나 Serverless Framework를 사용하면 인프라 정의와 배포를 편리하게 관리할 수 있습니다.",
        timestamp: "2026-02-10T09:30:25Z",
      },
    ],
    createdAt: "2026-02-10T09:30:00Z",
    archivedAt: "2026-02-25T17:00:00Z",
    messageCount: 7,
    model: "Claude Opus 4.6",
  },
];
