import { PageHeader } from "@/shared/layout/page-header/page-header";
import { Button } from "@/shared/ui/button/button";
import { OrdersScreen } from "@/widgets/orders/orders-screen";

export default function OrdersPage() {
  return (
    <section>
      <PageHeader
        title="Orders"
        subtitle="Управление заказами и их статусами"
        actions={<Button variant="primary">Create Order</Button>}
      />
      <OrdersScreen />
    </section>
  );
}