import { SidebarLayout } from "./layouts";

interface SidebarProps {
  children?: React.ReactNode;
  onClose?: () => void;
}

export default function Sidebar({ children, onClose }: SidebarProps) {
  return (
    <SidebarLayout>
      {children}
    </SidebarLayout>
  );
}