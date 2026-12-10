"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { mockCredentials } from "@/mock/mock";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import LogoMarkt from "./logo-markt";

export default function UserLogin() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const isValidLogin =
            username === mockCredentials.username &&
            password === mockCredentials.password;

        if (!isValidLogin) {
            setErrorMessage("Benutzername oder Passwort ist ungültig.");
            return;
        }

        setErrorMessage(null);
        router.push("/dashboard");
    };

    return (
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                <div className="flex flex-col items-center justify-center">

                    <LogoMarkt reverse withoutTitle />
                </div>
                    <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white w-full text-center">
                        Melden Sie sich an
                    </h1>
                <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <Label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Benutzername</Label>
                        <Input type="text" name="username" id="username" value={username} onChange={(event) => { setUsername(event.target.value); }} autoComplete="username" required className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="admin" />
                    </div>
                    <div>
                        <Label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Passwort</Label>
                        <Input type="password" name="password" id="password" value={password} onChange={(event) => { setPassword(event.target.value); }} autoComplete="current-password" required placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        />
                    </div>
                    {errorMessage ? (
                        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                            {errorMessage}
                        </p>
                    ) : null}
                    <Button type="submit" className="w-full">Anmelden</Button>
                </form>
            </div>
        </div>

    )
}