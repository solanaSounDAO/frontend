import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  HomeIcon,
  ChartBarIcon,
  UserGroupIcon,
  RocketLaunchIcon,
  TrophyIcon,
  FireIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Discover', href: '/', icon: HomeIcon },
  { name: 'Top Charts', href: '/charts', icon: TrophyIcon },
  { name: 'Trending', href: '/trending', icon: FireIcon },
  { name: 'New Releases', href: '/new', icon: ClockIcon },
  { name: 'Trading', href: '/trading', icon: ChartBarIcon },
  { name: 'Artists', href: '/artists', icon: UserGroupIcon },
  { name: 'Create Music', href: '/create', icon: RocketLaunchIcon },
];

const genres = [
  'Hip Hop',
  'Electronic',
  'Pop',
  'Rock',
  'R&B',
  'Jazz',
  'Classical',
  'Country'
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="hidden lg:flex lg:flex-shrink-0">
      <div className="flex flex-col w-64">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200 pt-5 pb-4 overflow-y-auto">
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={classNames(
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md'
                  )}
                >
                  <item.icon
                    className={classNames(
                      isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600',
                      'mr-3 flex-shrink-0 h-6 w-6'
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                </a>
              );
            })}
          </nav>

          <div className="mt-8 px-3">
            <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Browse by Genre
            </h3>
            <div className="mt-3 space-y-1">
              {genres.map((genre) => (
                <a
                  key={genre}
                  href={`/genre/${genre.toLowerCase().replace(' ', '-')}`}
                  className="group flex items-center px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:text-gray-900 hover:bg-gray-50"
                >
                  {genre}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}