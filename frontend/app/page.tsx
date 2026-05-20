import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Home() {
  return (
    <Card className="absolute left-1/2 top-1/2 -translate-1/2 w-[80%] md:w-1/3">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Acesse sua conta!</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div>
            <Label htmlFor="email">Digite seu email:</Label>
            <Input id="email" placeholder="exemplo@exemplo.com"/>
          </div>
          <div>
            <Label htmlFor="senha">Digite sua senha:</Label>
            <Input id="senha" placeholder="•••••••••••••••"/>
          </div>
          <Button className="w-full" type="submit">Entrar</Button>
        </form>
      </CardContent>
    </Card>
  );
}
