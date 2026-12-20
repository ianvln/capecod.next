import classNames from "classnames";
import { OpeningHourByDate } from "../../api/openinghours";
import useShopTime from "../../effects/general/useShopTime";
import { useTranslation } from "../../i18n/useTranslation";
import styles from './OpeningHours.module.scss';

interface OpeningHoursByDateProps {
    openingHours: OpeningHourByDate[];
}

/** Opening hours for specific dates, e.g. around the holidays. */
const OpeningHoursByDate = ({ openingHours }: OpeningHoursByDateProps) => {
    const { t, locale } = useTranslation();
    const now = useShopTime();

    return (
        <table className={styles.table}>
            <tbody>
            {openingHours.map(o => {
                const isToday = now?.dateISO === o.dateISO;

                return (
                    <tr key={o.dateISO} className={classNames(styles.row, {
                        [styles.today]: isToday,
                        [styles.closed]: o.isClosed
                    })}>
                        <th scope="row" className={styles.day}>
                            {o.date[locale]}
                            {isToday && <span className={styles.todayBadge}>{t.openingHours.today}</span>}
                        </th>
                        <td className={styles.hours}>
                            {o.isClosed ? t.openingHours.closed : <>{o.startTime} – {o.endTime}</>}
                        </td>
                    </tr>
                );
            })}
            </tbody>
        </table>
    );
}

export default OpeningHoursByDate;
