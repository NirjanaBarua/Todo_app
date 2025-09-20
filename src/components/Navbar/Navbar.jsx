import React from 'react';

const Navbar = () => {
    return (
       <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">Todo App</a>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1">
                    <li><a>All Tasks</a></li>
                    <li><a>Active</a></li>
                    <li><a>Completed</a></li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;