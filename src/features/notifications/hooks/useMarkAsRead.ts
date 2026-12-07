import { useMutation, useQueryClient, type InfiniteData } from "@tanstack/react-query";
import { useAppSelector } from "@/app/hooks";
import {
  markNotificationAsRead,
  markAllNotificationsAsRead,
  type NotificationsResponse,
} from "../notificationsApi";
import toast from "react-hot-toast";

type ListData = InfiniteData<NotificationsResponse>;

export function useMarkAsRead() {
  const token = useAppSelector((s) => s.auth.token);
  const qc = useQueryClient();

  const listKey = ["notifications", "list", token];
  const countKey = ["notifications", "unread-count", token];

  // Mark notifications as read in the cached list and lower the unread counter
  // right away, so the UI (including the navbar badge) updates instantly.
  // Returns a snapshot so the change can be rolled back if the request fails.
  const applyOptimisticRead = async (isTarget: (id: string) => boolean) => {
    await Promise.all([
      qc.cancelQueries({ queryKey: listKey }),
      qc.cancelQueries({ queryKey: countKey }),
    ]);

    const prevList = qc.getQueryData<ListData>(listKey);
    const prevCount = qc.getQueryData<number>(countKey);

    let newlyRead = 0;
    if (prevList) {
      qc.setQueryData<ListData>(listKey, {
        ...prevList,
        pages: prevList.pages.map((page) => ({
          ...page,
          notifications: page.notifications.map((n) => {
            if (!n.isRead && isTarget(n._id)) {
              newlyRead += 1;
              return { ...n, isRead: true };
            }
            return n;
          }),
        })),
      });
    }

    if (typeof prevCount === "number" && newlyRead > 0) {
      qc.setQueryData<number>(countKey, Math.max(0, prevCount - newlyRead));
    }

    return { prevList, prevCount };
  };

  const rollback = (ctx?: { prevList?: ListData; prevCount?: number }) => {
    if (!ctx) return;
    qc.setQueryData(listKey, ctx.prevList);
    qc.setQueryData(countKey, ctx.prevCount);
  };

  const refresh = () => {
    qc.invalidateQueries({ queryKey: listKey });
    qc.invalidateQueries({ queryKey: countKey });
  };

  const markOne = useMutation({
    mutationFn: markNotificationAsRead,
    onMutate: (id: string) => applyOptimisticRead((nid) => nid === id),
    onError: (_e, _id, ctx) => rollback(ctx),
    onSettled: refresh,
  });

  const markAll = useMutation({
    mutationFn: markAllNotificationsAsRead,
    onMutate: async () => {
      const ctx = await applyOptimisticRead(() => true);
      // Everything is read now, even notifications on pages not loaded yet.
      qc.setQueryData<number>(countKey, 0);
      return ctx;
    },
    onSuccess: () => toast.success("All notifications marked as read"),
    onError: (e: Error, _v, ctx) => {
      rollback(ctx);
      toast.error(e.message);
    },
    onSettled: refresh,
  });

  return { markOne, markAll };
}
