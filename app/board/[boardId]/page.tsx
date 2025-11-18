import { BoardPage } from '@/pages/board';

// Next.js 15에서 params는 Promise이지만,
// BoardPage 컴포넌트가 useParams()로 내부에서 처리하므로 전달 불필요
export default function BoardPageRoute() {
  return <BoardPage />;
} 