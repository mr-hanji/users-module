import AuthGuard from "../components/AuthGuard";

export default function HomePage() {
   return;
   <AuthGuard>
      <div>Home</div>
   </AuthGuard>;
}
