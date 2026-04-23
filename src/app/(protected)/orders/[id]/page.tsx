import { PageHeader } from "@/shared/layout/page-header/page-header";
import { Button } from "@/shared/ui/button/button";
import { OrderDetailShell } from "@/widgets/orders/order-detail-shell";

type OrderDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id: orderId } = await params;

  return (
    <section>
      <PageHeader
        title={`Order ${orderId}`}
        subtitle="Detail shell (UI-only)"
        actions={<Button variant="secondary">Back to Orders</Button>}
      />

      <OrderDetailShell orderId={orderId} />
    </section>
  );
}