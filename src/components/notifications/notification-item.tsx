import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import cn from "classnames";
import type { Notification } from "@/types";
import styles from "./notifications.module.scss";

dayjs.extend(relativeTime);

type Props = {
  item: Notification;
  onMarkAsRead: (id: string) => void;
};

const TYPE_LABELS: Record<Notification["type"], string> = {
  error: "Error",
  info: "Info",
  success: "Success",
  warning: "Warning",
};

export default function NotificationItem({ item, onMarkAsRead }: Props) {
  return (
    <li
      className={cn(styles["item"], !item.read && styles["item--unread"])}
    >
      <div className={styles["item-header"]}>
        <span
          className={cn(
            styles["item-badge"],
            styles[`item-badge--${item.type}`],
          )}
        >
          {TYPE_LABELS[item.type]}
        </span>
        <span className={styles["item-title"]}>{item.title}</span>
        <span className={styles["item-time"]}>
          {dayjs(item.timestamp).fromNow()}
        </span>
      </div>
      <p className={styles["item-message"]}>{item.message}</p>
      {!item.read && (
        <button
          className={styles["mark-button"]}
          type="button"
          onClick={() => onMarkAsRead(item.id)}
        >
          Mark as read
        </button>
      )}
    </li>
  );
}
