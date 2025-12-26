import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';
import { getUser, logout } from '@/utils/auth';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const Header = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <div className="h-16 bg-gradient-to-r from-purple-700 to-purple-900 flex items-center justify-between px-6 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <span className="text-purple-700 font-bold text-xl">D</span>
          </div>
          <span className="text-white font-bold text-xl">digitalflake</span>
        </div>
        <button
          onClick={() => setShowLogoutDialog(true)}
          data-testid="user-profile-button"
          className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <User className="text-white" size={20} />
        </button>
      </div>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent data-testid="logout-modal">
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="text-red-600" size={32} />
              </div>
            </div>
            <AlertDialogTitle className="text-center text-xl">Log Out</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Are you sure you want to log out?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row justify-center gap-3">
            <AlertDialogCancel data-testid="logout-cancel-button" className="mt-0">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              data-testid="logout-confirm-button"
              className="bg-purple-700 hover:bg-purple-800"
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default Header;