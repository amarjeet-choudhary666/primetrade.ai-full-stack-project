'use client';

import React, { useState, useEffect } from 'react';
import { User } from '@/lib/api';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { api } from '@/lib/api';
import { setUser } from '@/lib/auth';

export const ProfileCard: React.FC = () => {
    const [user, setUserState] = useState<User | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: '' });
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await api.getProfile();
            setUserState(response.data);
            setFormData({ name: response.data.name });
        } catch (error) {
            setError('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            setError('Name is required');
            return;
        }

        setUpdating(true);
        setError('');

        try {
            const response = await api.updateProfile({ name: formData.name.trim() });
            setUserState(response.data);
            setUser(response.data); // Update localStorage
            setIsEditing(false);
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Update failed');
        } finally {
            setUpdating(false);
        }
    };

    const handleCancel = () => {
        setFormData({ name: user?.name || '' });
        setIsEditing(false);
        setError('');
    };

    if (loading) {
        return (
            <Card>
                <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                </div>
            </Card>
        );
    }

    if (!user) {
        return (
            <Card>
                <p className="text-red-600">Failed to load profile</p>
            </Card>
        );
    }

    return (
        <Card>
            <h2 className="text-xl font-semibold mb-4">Profile</h2>

            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}

            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <Input
                        label="Name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ name: e.target.value })}
                        placeholder="Enter your name"
                    />

                    <div className="flex justify-end space-x-3">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={handleCancel}
                            disabled={updating}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            loading={updating}
                        >
                            Save Changes
                        </Button>
                    </div>
                </form>
            ) : (
                <div>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <p className="text-gray-900">{user.name}</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <p className="text-gray-900">{user.email}</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Member Since</label>
                            <p className="text-gray-900">
                                {new Date(user.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Button onClick={() => setIsEditing(true)}>
                            Edit Profile
                        </Button>
                    </div>
                </div>
            )}
        </Card>
    );
};