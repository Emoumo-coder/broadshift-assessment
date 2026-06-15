import { useNavigate } from "react-router-dom";

import { EmptyState } from "../components/ui/state-message";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <EmptyState
      title="That page is not here"
      description="The link may be old, or the page may have moved."
      actionLabel="Back to home"
      onAction={() => navigate("/")}
    />
  );
}
