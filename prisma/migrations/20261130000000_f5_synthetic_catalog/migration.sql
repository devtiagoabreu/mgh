-- CreateTable
CREATE TABLE "tenant_plans" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "plan_key" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    "deletedAt" TIMESTAMPTZ(3),

    CONSTRAINT "tenant_plans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cohorts" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "cohort_key" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    "deletedAt" TIMESTAMPTZ(3),

    CONSTRAINT "cohorts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cohort_members" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "cohortId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    "deletedAt" TIMESTAMPTZ(3),

    CONSTRAINT "cohort_members_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "tenant_plans_tenant_id_plan_key_idx" ON "tenant_plans"("tenant_id", "plan_key");

-- CreateIndex
CREATE UNIQUE INDEX "tenant_plans_tenant_id_plan_key_key" ON "tenant_plans"("tenant_id", "plan_key");

-- CreateIndex
CREATE UNIQUE INDEX "tenant_plans_tenant_id_id_key" ON "tenant_plans"("tenant_id", "id");

-- CreateIndex
CREATE INDEX "cohorts_tenant_id_cohort_key_idx" ON "cohorts"("tenant_id", "cohort_key");

-- CreateIndex
CREATE UNIQUE INDEX "cohorts_tenant_id_cohort_key_key" ON "cohorts"("tenant_id", "cohort_key");

-- CreateIndex
CREATE UNIQUE INDEX "cohorts_tenant_id_id_key" ON "cohorts"("tenant_id", "id");

-- CreateIndex
CREATE INDEX "cohort_members_tenant_id_cohortId_idx" ON "cohort_members"("tenant_id", "cohortId");

-- CreateIndex
CREATE INDEX "cohort_members_tenant_id_userId_idx" ON "cohort_members"("tenant_id", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "cohort_members_tenant_id_cohortId_userId_key" ON "cohort_members"("tenant_id", "cohortId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "cohort_members_tenant_id_id_key" ON "cohort_members"("tenant_id", "id");

-- AddForeignKey
ALTER TABLE "tenant_plans" ADD CONSTRAINT "tenant_plans_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("tenant_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cohorts" ADD CONSTRAINT "cohorts_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("tenant_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cohort_members" ADD CONSTRAINT "cohort_members_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("tenant_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cohort_members" ADD CONSTRAINT "cohort_members_tenant_id_cohortId_fkey" FOREIGN KEY ("tenant_id", "cohortId") REFERENCES "cohorts"("tenant_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cohort_members" ADD CONSTRAINT "cohort_members_tenant_id_userId_fkey" FOREIGN KEY ("tenant_id", "userId") REFERENCES "users"("tenant_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- tenant_plans
ALTER TABLE public."tenant_plans" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."tenant_plans" FORCE ROW LEVEL SECURITY;
CREATE POLICY "tenant_plans_tenant_select" ON public."tenant_plans" FOR SELECT TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "tenant_plans_tenant_insert" ON public."tenant_plans" FOR INSERT TO PUBLIC
  WITH CHECK ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "tenant_plans_tenant_update" ON public."tenant_plans" FOR UPDATE TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid)
  WITH CHECK ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "tenant_plans_tenant_delete" ON public."tenant_plans" FOR DELETE TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);

-- cohorts
ALTER TABLE public."cohorts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."cohorts" FORCE ROW LEVEL SECURITY;
CREATE POLICY "cohorts_tenant_select" ON public."cohorts" FOR SELECT TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "cohorts_tenant_insert" ON public."cohorts" FOR INSERT TO PUBLIC
  WITH CHECK ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "cohorts_tenant_update" ON public."cohorts" FOR UPDATE TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid)
  WITH CHECK ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "cohorts_tenant_delete" ON public."cohorts" FOR DELETE TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);

-- cohort_members
ALTER TABLE public."cohort_members" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."cohort_members" FORCE ROW LEVEL SECURITY;
CREATE POLICY "cohort_members_tenant_select" ON public."cohort_members" FOR SELECT TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "cohort_members_tenant_insert" ON public."cohort_members" FOR INSERT TO PUBLIC
  WITH CHECK ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "cohort_members_tenant_update" ON public."cohort_members" FOR UPDATE TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid)
  WITH CHECK ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
CREATE POLICY "cohort_members_tenant_delete" ON public."cohort_members" FOR DELETE TO PUBLIC
  USING ("tenant_id" = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
