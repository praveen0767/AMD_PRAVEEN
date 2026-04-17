import AccountMenu from './AccountMenu';
import ReorderMenu from './ReorderMenu';
import CartMenu from './CartMenu';

export default function UserActions() {
    return (
        <div className="flex items-center gap-2 sm:gap-6 font-medium text-sm">
            <ReorderMenu />
            <AccountMenu />
            <CartMenu />
        </div>
    );
}
