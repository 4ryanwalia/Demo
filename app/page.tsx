import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold text-center w-full">
          Welcome to Clerk Authentication
        </h1>
      </div>

      <div className="relative flex place-items-center">
        <SignedOut>
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-2xl font-semibold">Please sign in to continue</h2>
            <div className="flex gap-4">
              <SignInButton mode="modal">
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </div>
        </SignedOut>
        
        <SignedIn>
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-2xl font-semibold">Welcome! You are signed in.</h2>
            <p className="text-gray-600">You can now access protected content.</p>
          </div>
        </SignedIn>
      </div>
    </main>
  );
}
