#!/usr/bin/env python3
import sys, random, datetime

def is_weekday(dt):
    return dt.weekday() < 5

def adjust_to_weekday(dt, shift="earlier"):
    if dt.weekday() == 5: # Sat
        return dt - datetime.timedelta(days=1) if shift == "earlier" else dt + datetime.timedelta(days=2)
    elif dt.weekday() == 6: # Sun
        return dt - datetime.timedelta(days=2) if shift == "earlier" else dt + datetime.timedelta(days=1)
    return dt

def generate_schedule(target_day=10, base_salary=14000000, months_count=4, start_year=2026, start_month=9):
    results = []
    
    # prev balance starting around 1.2M - 3.5M with odd units from 001 to 999
    base_prev = random.randint(1200, 3500) * 1000
    current_prev_bal = base_prev + random.randint(1, 999)
    
    curr_y = start_year
    curr_m = start_month
    
    month_data = []
    for _ in range(months_count):
        raw_dt = datetime.date(curr_y, curr_m, target_day)
        actual_dt = adjust_to_weekday(raw_dt)
        
        # salary with slight variation +/- 8%
        var_percent = random.uniform(-0.08, 0.08)
        salary_base = int(base_salary * (1.0 + var_percent))
        
        # Random tail 001 - 999 (avoiding 000)
        # Allows tails like 005, 018, 042, 305, 829
        tail = random.randint(1, 999)
        salary_amt = (salary_base // 1000) * 1000 + tail
        
        m_str = f"T{curr_m:02d}/{curr_y}"
        month_data.append((m_str, actual_dt, salary_amt))
        
        curr_m -= 1
        if curr_m < 1:
            curr_m = 12
            curr_y -= 1
            
    # Compute balances
    day_names = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"]
    for m_str, dt, amt in month_data:
        new_bal = current_prev_bal + amt
        hour = random.randint(8, 11)
        minute = random.randint(10, 55)
        second = random.randint(10, 55)
        
        time_str = f"{dt.strftime('%d/%m/%Y')} {hour:02d}:{minute:02d}:{second:02d}"
        d_name = day_names[dt.weekday()]
        
        results.append({
            "month": m_str,
            "date": time_str,
            "day_name": d_name,
            "amount": f"{amt:,} đ",
            "prev_bal": f"{current_prev_bal:,} đ",
            "new_bal": f"{new_bal:,} đ"
        })
        
        # Next realistic prev_bal with random tail 001 - 999
        current_prev_bal = random.randint(1100, 3200) * 1000 + random.randint(1, 999)
        
    return results

if __name__ == "__main__":
    base = 14000000
    if len(sys.argv) > 1:
        base = int(sys.argv[1].replace(".", "").replace(",", ""))
    
    sched = generate_schedule(target_day=10, base_salary=base)
    print(f"=== BẢNG LƯƠNG GỢI Ý CHUẨN SỐ LẺ (BASE: {base:,} VNĐ, TAIL 001-999) ===")
    for s in sched:
        print(f"[{s['month']}] Ngày: {s['date']} ({s['day_name']}) | Nhận: +{s['amount']} | Số dư: {s['new_bal']}")
