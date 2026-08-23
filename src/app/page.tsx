"use client";

import { FormEvent, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Reception = { id: string; name: string; date: string; time: string; ageGroup: string; activity: string; category: string };

const times = ["10:00～", "13:00～", "15:00～"];
const ageGroups = ["大人", "高校生／中学生", "小学生", "未就学児"];
const activities = ["大洲市カヌー", "ハイスペック艇", "カヌー2人乗り", "SUP", "MEGASUP"];

export default function Home() {
  const [receptions, setReceptions] = useState<Reception[]>([]);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadReceptions() {
      const { data, error } = await supabase
        .from("receptions")
        .select("id, name, reception_date, reception_time, age_group, activity, category")
        .order("created_at", { ascending: false });

      if (error) {
        setNotice("受付一覧を読み込めませんでした。もう一度お試しください");
      } else {
        setReceptions((data ?? []).map((item) => ({
          id: item.id,
          name: item.name,
          date: item.reception_date,
          time: item.reception_time,
          ageGroup: item.age_group,
          activity: item.activity,
          category: item.category,
        })));
      }
      setLoading(false);
    }

    loadReceptions();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const reception: Reception = {
      id: "", name: String(data.get("name")), date: String(data.get("date")),
      time: String(data.get("time")), ageGroup: String(data.get("ageGroup")),
      activity: String(data.get("activity")), category: String(data.get("category")),
    };
    setSaving(true);
    setNotice("");
    const { data: saved, error } = await supabase
      .from("receptions")
      .insert({
        name: reception.name,
        reception_date: reception.date,
        reception_time: reception.time,
        age_group: reception.ageGroup,
        activity: reception.activity,
        category: reception.category,
      })
      .select("id")
      .single();

    if (error) {
      setNotice("受付を保存できませんでした。もう一度お試しください");
    } else {
      setReceptions((current) => [{ ...reception, id: saved.id }, ...current]);
      setNotice(`${reception.name}さんの受付を保存しました`);
      form.reset();
    }
    setSaving(false);
  }

  return (
    <main>
      <header className="hero"><div className="heroInner">
        <p className="eyebrow">SHIROSHITA TERRACE</p><h1>カヌー・SUP 受付</h1><p>川の時間を、もっと気軽に。</p>
      </div></header>

      <div className="container">
        <section className="card formCard" aria-labelledby="form-title">
          <div className="sectionHeading"><span>01</span><div><h2 id="form-title">受付内容を入力</h2><p>すべての項目を入力してください</p></div></div>
          <form onSubmit={handleSubmit}>
            <label>お名前<input name="name" type="text" placeholder="例：山田 太郎" required /></label>
            <div className="formRow">
              <label>日付<input name="date" type="date" required /></label>
              <label>時間<select name="time" defaultValue="" required><option value="" disabled>選択してください</option>{times.map((time) => <option key={time}>{time}</option>)}</select></label>
            </div>
            <fieldset><legend>年齢区分</legend><div className="choiceGrid ageChoices">
              {ageGroups.map((item) => <label className="choice" key={item}><input type="radio" name="ageGroup" value={item} required /><span>{item}</span></label>)}
            </div></fieldset>
            <label>カヌー・SUPの種類<select name="activity" defaultValue="" required><option value="" disabled>種類を選択してください</option>{activities.map((activity) => <option key={activity}>{activity}</option>)}</select></label>
            <fieldset><legend>種別</legend><div className="choiceGrid typeChoices">
              {["体験", "レンタル"].map((item) => <label className="choice" key={item}><input type="radio" name="category" value={item} required /><span>{item}</span></label>)}
            </div></fieldset>
            <button type="submit" disabled={saving}>{saving ? "保存中…" : "受付する"} <span aria-hidden="true">→</span></button>
            {notice && <p className="notice" role="status">✓ {notice}</p>}
          </form>
        </section>

        <section className="listSection" aria-labelledby="list-title">
          <div className="sectionHeading"><span>02</span><div><h2 id="list-title">受付一覧</h2><p>{receptions.length}件の受付</p></div></div>
          {loading ? <div className="emptyState"><h3>受付一覧を読み込み中…</h3></div> : receptions.length === 0 ? <div className="emptyState"><div aria-hidden="true">⌁</div><h3>まだ受付はありません</h3><p>上のフォームから受付を追加してください</p></div> :
            <div className="receptionList">{receptions.map((item) => <article className="receptionItem" key={item.id}>
              <div className="dateBadge"><strong>{item.time.replace("～", "")}</strong><span>{item.date}</span></div>
              <div className="receptionDetails"><h3>{item.name} <small>{item.ageGroup}</small></h3><p>{item.activity}</p></div>
              <span className="category">{item.category}</span>
            </article>)}</div>}
        </section>
      </div>
      <footer>© しろしたテラス</footer>
    </main>
  );
}
