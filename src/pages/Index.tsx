import LoginHeader from "@/components/LoginHeader";
import LoginForm from "@/components/LoginForm";
import LoginFooter from "@/components/LoginFooter";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LoginHeader />
      <LoginForm />
      <LoginFooter />
    </div>
  );
};

export default Index;
