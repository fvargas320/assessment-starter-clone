"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  fetchNotifications,
  markAllAsRead,
  markAsRead,
  selectNotificationItems,
  selectNotificationsLoading,
  selectUnreadCount,
} from "@/redux/features/notifications";
import NotificationItem from "./notification-item";
import styles from "./notifications.module.scss";

export default function Notifications() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectNotificationItems);
  const loading = useAppSelector(selectNotificationsLoading);
  const unreadCount = useAppSelector(selectUnreadCount);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  useEffect(() => {
    document.title = unreadCount > 0 ? `(${unreadCount}) Anivive` : "Anivive";
  }, [unreadCount]);

  return (
    <div className={styles["notifications"]}>
      <button
        aria-label="Notifications"
        className={styles["bell"]}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg
          aria-hidden="true"
          className={styles["bell-icon"]}
          fill="none"
          height="20"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="20"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span aria-hidden="true" className={styles["badge"]}>
            {unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div className={styles["panel"]}>
          <div className={styles["panel-header"]}>
            <h2 className={styles["panel-title"]}>Notifications</h2>
            <button
              className={styles["mark-all-button"]}
              type="button"
              onClick={() => dispatch(markAllAsRead())}
            >
              Mark all as read
            </button>
          </div>
          <div className={styles["panel-body"]}>
            {loading && (
              <p className={styles["status-message"]}>Loading notifications...</p>
            )}
            {!loading && items.length === 0 && (
              <p className={styles["status-message"]}>No notifications.</p>
            )}
            {!loading && items.length > 0 && (
              <ul className={styles["list"]}>
                {items.map((item) => (
                  <NotificationItem
                    key={item.id}
                    item={item}
                    onMarkAsRead={(id) => dispatch(markAsRead(id))}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
