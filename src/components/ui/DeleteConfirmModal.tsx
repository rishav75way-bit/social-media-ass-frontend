import { X } from 'lucide-react';
import { Button } from '@components/ui/Button/Button';
import { Card, CardBody } from '@components/ui/Card/Card';

interface DeleteConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    isDeleting?: boolean;
}

export const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, isDeleting }: DeleteConfirmModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200">
            <Card className="w-full max-w-md animate-in zoom-in-95 duration-200">
                <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-secondary-900">Delete Post</h2>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full hover:bg-secondary-100 transition-colors"
                            disabled={isDeleting}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <p className="text-secondary-600 mb-6">
                        Are you sure you want to delete this post? This action cannot be undone.
                    </p>

                    <div className="flex gap-3 justify-end">
                        <Button
                            variant="outline"
                            onClick={onClose}
                            disabled={isDeleting}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={onConfirm}
                            isLoading={isDeleting}
                            className="bg-red-500 hover:bg-red-600"
                        >
                            Delete Post
                        </Button>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};
