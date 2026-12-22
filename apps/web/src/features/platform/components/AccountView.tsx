// @boundary: server
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";
import { ProfileForm } from "@/features/identity/components/ProfileForm";
import { getDemoUser } from "@/features/identity/mock";
import { PlanPanel } from "@/features/subscriptions/components/PlanPanel";
import { getMySubscription, listPlans } from "@/features/subscriptions/mock";

export async function AccountView() {
  const [user, subscription, plans] = await Promise.all([
    getDemoUser(),
    getMySubscription(),
    listPlans(),
  ]);
  const plan = plans.find((p) => p.id === subscription.planId) ?? null;

  return (
    <PanelContainer>
      <PageHeader title="Mi cuenta" description="Tu plan y tus datos." />
      <div className="grid gap-6 lg:grid-cols-2">
        <section
          aria-labelledby="perfil"
          className="border-border bg-card order-2 grid content-start gap-5 rounded-lg border p-6"
        >
          <h2 id="perfil" className="text-lg font-semibold">
            Datos personales
          </h2>
          <ProfileForm defaultValues={{ name: user.name, email: user.email }} />
        </section>
        <PlanPanel subscription={subscription} plan={plan} />
      </div>
    </PanelContainer>
  );
}
