import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="w-full flex items-center justify-center py-24 px-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 text-center">
          <AlertCircle className="h-10 w-10 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-bold">{t("notFoundTitle")}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{t("notFoundDesc")}</p>
          <Link href="/">
            <Button className="mt-6" data-testid="btn-not-found-home">
              {t("backHome")}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
