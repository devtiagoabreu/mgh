"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectComponent as Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { CheckboxComponent as Checkbox } from "@/components/ui/checkbox";
import { RadioGroupComponent as RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { DialogComponent as Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose, DialogFooter } from "@/components/ui/dialog";
import { PopoverComponent as Popover, PopoverTrigger, PopoverContent, PopoverAnchor } from "@/components/ui/popover";
import { TabsComponent as Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { cn } from "@/lib/utils";

const tokens = [
  { name: "--mgh-color-surface", value: "var(--mgh-color-surface)" },
  { name: "--mgh-color-text", value: "var(--mgh-color-text)" },
  { name: "--mgh-color-action-bg", value: "var(--mgh-color-action-bg)" },
  { name: "--mgh-color-focus", value: "var(--mgh-color-focus)" },
  { name: "--mgh-color-danger-bg", value: "var(--mgh-color-danger-bg)" },
  { name: "--mgh-color-positive-fg", value: "var(--mgh-color-positive-fg)" },
  { name: "--mgh-color-caution-fg", value: "var(--mgh-color-caution-fg)" },
  { name: "--mgh-color-border", value: "var(--mgh-color-border)" },
  { name: "--mgh-space-4", value: "var(--mgh-space-4)" },
  { name: "--mgh-space-8", value: "var(--mgh-space-8)" },
  { name: "--mgh-radius-card", value: "var(--mgh-radius-card)" },
  { name: "--mgh-radius-panel", value: "var(--mgh-radius-panel)" },
  { name: "--mgh-font-body", value: "var(--mgh-font-body)" },
  { name: "--mgh-font-h1", value: "var(--mgh-font-h1)" },
] as const;

export default function DesignPage() {
  const [open, setOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [selectedTab, setSelectedTab] = React.useState("components");

  return (
    <div className="mgh-shell">
      <h1 className="mgh-heading-1 mgh-copy--muted mb-6">Catálogo de componentes</h1>

      <Tabs className="mb-8">
        <TabsList>
          <TabsTrigger
            onValueChange={() => setSelectedTab("components")}
            data-state={selectedTab === "components" ? "active" : "inactive"}
          >
            Componentes
          </TabsTrigger>
          <TabsTrigger
            onValueChange={() => setSelectedTab("tokens")}
            data-state={selectedTab === "tokens" ? "active" : "inactive"}
          >
            Tokens
          </TabsTrigger>
        </TabsList>

        {selectedTab === "components" && (
          <TabsPanel className="space-y-8">
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Button</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button variant="default">Padrão</Button>
                    <Button variant="destructive">Destrutivo</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="secondary">Secundário</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Badge</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="secondary">Secundário</Badge>
                    <Badge variant="destructive">Destrutivo</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Input</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Label htmlFor="input-nome">Nome</Label>
                  <Input id="input-nome" placeholder="Digite seu nome" />
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Select</CardTitle>
                </CardHeader>
                <CardContent className="w-64">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Escolha uma opção" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a">Opção A</SelectItem>
                      <SelectItem value="b">Opção B</SelectItem>
                      <SelectItem value="c">Opção C</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Checkbox</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Checkbox>Concordo com os termos</Checkbox>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Radio Group</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <RadioGroup>
                    <RadioGroupItem value="a">Opção A</RadioGroupItem>
                    <RadioGroupItem value="b">Opção B</RadioGroupItem>
                  </RadioGroup>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Textarea</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Label htmlFor="textarea-obs">Observações</Label>
                  <Textarea id="textarea-obs" rows={3} placeholder="Escreva aqui…" />
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Separator</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <span>Antes</span>
                    <Separator />
                    <span>Depois</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Skeleton</CardTitle>
                </CardHeader>
                <CardContent className="flex gap-4">
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-10 w-24" />
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Dialog</CardTitle>
                </CardHeader>
                <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>Abrir diálogo</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Título do diálogo</DialogTitle>
                      </DialogHeader>
                      <DialogDescription>
                        Este é um diálogo de exemplo.
                      </DialogDescription>
                      <DialogFooter>
                        <DialogClose>Fechar</DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Popover</CardTitle>
                </CardHeader>
                <CardContent>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button>Ações</Button>
                    </PopoverTrigger>
                    <PopoverContent>
                      <PopoverAnchor>
                        <div className="flex flex-col space-y-1">
                          <button className="text-left w-full py-2">Editar</button>
                          <button className="text-left w-full py-2">Excluir</button>
                        </div>
                      </PopoverAnchor>
                    </PopoverContent>
                  </Popover>
                </CardContent>
              </Card>

              <Card className="p-4">
                <CardHeader>
                  <CardTitle>Confirm Dialog</CardTitle>
                </CardHeader>
                <CardContent>
                  <ConfirmDialog
                    open={confirmOpen}
                    onOpenChange={setConfirmOpen}
                    title="Confirmar ação"
                    description="Tem certeza que deseja prosseguir?"
                    actionLabel="Confirmar"
                    variant="danger"
                    onConfirm={() => setConfirmOpen(false)}
                  />
                  <Button onClick={() => setConfirmOpen(true)} variant="destructive" size="sm">
                    Excluir item
                  </Button>
                </CardContent>
              </Card>
            </section>
          </TabsPanel>
        )}

        {selectedTab === "tokens" && (
          <TabsPanel className="space-y-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="pb-2 text-font-caption text-text-muted">Token</th>
                  <th className="pb-2 text-font-caption text-text-muted">Valor</th>
                  <th className="pb-2 text-font-caption text-text-muted">Pré-visualização</th>
                </tr>
              </thead>
              <tbody>
                {tokens.map((t) => (
                  <tr key={t.name} className="border-t border-border-subtle">
                    <td className="py-3 text-sm text-text">
                      <code className="text-text-muted">{t.name}</code>
                    </td>
                    <td className="py-3 text-sm text-text-muted">{t.value}</td>
                    <td className="py-3">
                      <div
                        className="h-6 w-12 rounded-control border border-border-subtle"
                        style={{ backgroundColor: "var(--mgh-color-surface-raised)" }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TabsPanel>
        )}
      </Tabs>
    </div>
  );
}

function TabsPanel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn(className)}>{children}</div>;
}
