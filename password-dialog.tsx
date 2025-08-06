"use client"

import type React from "react"

import { useState } from "react"
import { CircleCheck, Eye, EyeOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axios from "axios"

export default function ResetPasswordCard() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  // const [email, setEmail] = useState("")
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const isValidPassword = (pwd: string) => {
    const alphanumericRegex = /^[a-zA-Z0-9]+$/
    return pwd.length >= 6 && alphanumericRegex.test(pwd)
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const fragmentWithoutHash = window.location.hash.substring(1);

  // Parse the key-value pairs
    const urlParams = new URLSearchParams(fragmentWithoutHash);
    
    const access_token = urlParams.get('access_token'); // Gets the value of the 'name' parameter
    const refresh_token = urlParams.get('refresh_token');
    const type = urlParams.get('type');

    if (!isValidPassword(password)) {
      alert("Password must be alphanumeric and at least 6 characters long!")
      return
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!")
      return
    }

    try {
      const res = await axios.post('https://annotify-107623690234.us-central1.run.app/auth/reset', {
        access_token,
        refresh_token,
        type,
        password
      });
      
      setIsCompleted(true);
    } catch (error: any) {
      alert(error.response.data.message);
      return
    }
  }

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center">
              <CircleCheck className="w-10 h-10 text-lime-500" />
            </div>
            <CardDescription>
              Your password has been successfully reset. You can now log in with your new password.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-900">Reset Your Password</CardTitle>
          <CardDescription>Enter your new password and confirm it below</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                  <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                </Button>
              </div>
              <p className="text-xs text-gray-500">Must be alphanumeric and at least 6 characters</p>
              {password && !isValidPassword(password) && (
                <p className="text-sm text-red-600">Password must be alphanumeric and at least 6 characters long</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                  <span className="sr-only">{showConfirmPassword ? "Hide password" : "Show password"}</span>
                </Button>
              </div>
            </div>
            {password && confirmPassword && password !== confirmPassword && (
              <p className="text-sm text-red-600">Passwords do not match</p>
            )}
            <Button
              type="submit"
              className="w-full bg-[#245F73] hover:bg-[#1e4f61] text-white mt-6"
              disabled={!password || !confirmPassword || password !== confirmPassword || !isValidPassword(password)}
            >
              Set Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
