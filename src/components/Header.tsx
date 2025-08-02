import React from 'react';
import Link from 'next/link';
import { BookOpen, User, CreditCard, TrendingUp, ChevronDown, Settings, BarChart3 } from 'lucide-react';
import { Button } from './ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    useUser,
    useClerk
} from '@clerk/nextjs';

export default function Header() {
    const { user } = useUser();
    const { signOut } = useClerk();

    return (
        <header className="text-white p-4 shadow-md" style={{
            backgroundImage: 'linear-gradient(to right, #006D77, #1DE9B6)'
        }}>
            <div className="container-custom flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <BookOpen className="h-8 w-8" />
                    <h1 className="text-xl font-bold">TestDaf AI Assistant</h1>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-sm mr-4 hidden md:block">
                        Prepare Your TestDaf Exam - Your Personal Online Tutor
                    </div>

                    {/* Show sign in/up buttons when user is not authenticated */}
                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button variant="ghost" className="text-white hover:bg-white/20" size="sm">
                                <User className="h-4 w-4 mr-2" />
                                Sign In
                            </Button>
                        </SignInButton>
                        <SignUpButton mode="modal">
                            <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/30" size="sm">
                                Sign Up
                            </Button>
                        </SignUpButton>
                    </SignedOut>

                    {/* Show user menu when authenticated */}
                    <SignedIn>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="text-white hover:bg-white/20" size="sm">
                                    <User className="h-4 w-4 mr-2" />
                                    My Account
                                    <ChevronDown className="h-4 w-4 ml-2" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem>
                                    <Settings className="h-4 w-4 mr-2" />
                                    Account Settings
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <BarChart3 className="h-4 w-4 mr-2" />
                                    My Progress
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href="/subscription" className="flex items-center w-full">
                                        <CreditCard className="h-4 w-4 mr-2" />
                                        Subscription
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="text-white hover:bg-white/20 p-2 rounded-full" size="sm">
                                    {user?.imageUrl ? (
                                        <img
                                            src={user.imageUrl}
                                            alt="Profile"
                                            className="w-8 h-8 rounded-full object-cover border-2 border-white/20"
                                        />
                                    ) : (
                                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                            <User className="h-4 w-4" />
                                        </div>
                                    )}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-64">
                                <div className="px-3 py-2">
                                    <div className="flex items-center gap-3">
                                        {user?.imageUrl ? (
                                            <img
                                                src={user.imageUrl}
                                                alt="Profile"
                                                className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                                            />
                                        ) : (
                                            <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-green-400 rounded-full flex items-center justify-center">
                                                <User className="h-5 w-5 text-white" />
                                            </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 truncate">
                                                {user?.firstName || user?.fullName || 'User'}
                                            </p>
                                            <p className="text-xs text-gray-500 truncate">
                                                {user?.emailAddresses[0]?.emailAddress}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={() => signOut()}
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                    </svg>
                                    Sign Out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SignedIn>
                </div>
            </div>
        </header>
    );
}