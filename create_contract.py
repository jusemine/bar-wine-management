#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成劳动合同Word文档"""

from docx import Document
from docx.shared import Pt, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn

def create_contract():
    doc = Document()

    # 设置默认字体
    doc.styles['Normal'].font.name = '宋体'
    doc.styles['Normal']._element.rPr.rFonts.set(qn('w:eastAsia'), '宋体')
    doc.styles['Normal'].font.size = Pt(12)

    # 标题
    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_run = title.add_run('劳动合同（夜场服务人员版）')
    title_run.font.size = Pt(16)
    title_run.font.bold = True

    doc.add_paragraph()  # 空行

    # 甲方信息
    doc.add_heading('甲方（用人单位）：', level=2)
    doc.add_paragraph('统一社会信用代码：')
    doc.add_paragraph('法定代表人：')
    doc.add_paragraph('住所：')
    doc.add_paragraph('联系电话：')

    # 乙方信息
    doc.add_heading('乙方（劳动者）：', level=2)
    doc.add_paragraph('身份证号码：')
    doc.add_paragraph('住址：')
    doc.add_paragraph('联系电话：')

    # 第一条：合同期限
    doc.add_heading('第一条 合同期限', level=2)
    doc.add_paragraph('第1款 合同类型')
    doc.add_paragraph('□ 固定期限：自 ____年__月__日起至 ____年__月__日止')
    doc.add_paragraph('□ 无固定期限：自 ____年__月__日起')

    doc.add_paragraph('第2款 试用期')
    doc.add_paragraph('□ 无试用期')
    doc.add_paragraph('□ 试用期：自 ____年__月__日起至 ____年__月__日止，试用期工资为：________元/月')

    # 第二条：工作内容
    doc.add_heading('第二条 工作内容与地点', level=2)
    doc.add_paragraph('第3款 工作岗位')
    doc.add_paragraph('乙方担任：________________ 岗位')
    doc.add_paragraph('岗位职责：_______________________________')

    doc.add_paragraph('第4款 工作地点')
    doc.add_paragraph('工作地点：_______________________________')

    doc.add_paragraph('第5款 工作时间')
    doc.add_paragraph('□ 标准工时制：每日工作 8 小时，每周工作 40 小时')
    doc.add_paragraph('□ 不定时工作制：因夜场经营需要，工作时间可能不固定')
    p = doc.add_paragraph()
    p.add_run('特殊约定：').bold = True
    p.add_run('因夜场经营需要，乙方同意根据实际营业情况调整工作时间。')

    # 第三条：劳动报酬
    doc.add_heading('第三条 劳动报酬', level=2)
    doc.add_paragraph('第6款 工资标准')
    doc.add_paragraph('1. 基本工资：__________元/月')
    doc.add_paragraph('2. 绩效工资：__________元/月（根据考核结果发放）')
    doc.add_paragraph('3. 其他补贴：__________元/月')
    doc.add_paragraph('4. 合计：__________元/月')

    doc.add_paragraph('第7款 工资发放')
    doc.add_paragraph('1. 发放时间：每月 __ 日发放上月工资')
    doc.add_paragraph('2. 发放方式：□ 银行转账 □ 现金')
    doc.add_paragraph('3. 乙方确认收款账户：')
    doc.add_paragraph('   开户行：_________________________')
    doc.add_paragraph('   账号：___________________________')

    # 第四条：离职管理
    doc.add_heading('第四条 离职管理', level=2)
    doc.add_paragraph('第10款 正常离职')
    doc.add_paragraph('1. 试用期离职：提前 __3__ 日通知甲方')
    doc.add_paragraph('2. 转正后离职：提前 __30__ 日书面通知甲方')
    doc.add_paragraph('3. 离职前应完成工作交接，填写《离职交接清单》')
    doc.add_paragraph('4. 离职前应归还甲方财物（工服、工牌、设备等）')

    doc.add_paragraph('第11款 突然离职（自离）')
    p = doc.add_paragraph()
    p.add_run('"突然离职"定义：').bold = True
    doc.add_paragraph('- 未按规定提前通知，连续缺勤 __3__ 日及以上')
    doc.add_paragraph('- 未完成工作交接，擅自离开岗位')
    doc.add_paragraph('- 其他未按离职程序办理的行为')

    p = doc.add_paragraph()
    p.add_run('后果：').bold = True
    doc.add_paragraph('1. 甲方有权要求乙方赔偿损失：')
    doc.add_paragraph('   - 重新招聘的费用：__________ 元')
    doc.add_paragraph('   - 培训成本：__________ 元')
    doc.add_paragraph('   - 经营损失：__________ 元')
    doc.add_paragraph('   - 其他损失：__________ 元')
    doc.add_paragraph('   合计赔偿金额：不超过 __1__ 个月工资')
    doc.add_paragraph('2. 甲方有权从未发放工资中扣除赔偿金')
    doc.add_paragraph('3. 情节严重者，甲方保留追究法律责任的权利')

    doc.add_paragraph('第12款 离职证明')
    doc.add_paragraph('1. 乙方完成所有离职手续后，甲方出具离职证明')
    doc.add_paragraph('2. 因突然离职未完成手续的，甲方暂不出具离职证明')
    doc.add_paragraph('3. 待乙方完成手续后，甲方补发离职证明')

    # 第五条：劳动纪律
    doc.add_heading('第五条 劳动纪律', level=2)
    doc.add_paragraph('第16款 基本要求')
    doc.add_paragraph('1. 遵守甲方各项规章制度')
    doc.add_paragraph('2. 按时上下班，不迟到早退')
    doc.add_paragraph('3. 完成工作任务，服从管理')
    doc.add_paragraph('4. 维护甲方声誉和利益')

    doc.add_paragraph('第17款 违纪处理')
    doc.add_paragraph('1. 轻微违纪：口头警告')
    doc.add_paragraph('2. 一般违纪：书面警告')
    doc.add_paragraph('3. 严重违纪：解除劳动合同，不予经济补偿')

    p = doc.add_paragraph()
    p.add_run('"严重违纪"包括：').bold = True
    doc.add_paragraph('- 连续旷工 __3__ 日或累计旷工 __5__ 日')
    doc.add_paragraph('- 严重失职，给甲方造成重大损失')
    doc.add_paragraph('- 与客人发生冲突，影响场所声誉')
    doc.add_paragraph('- 盗窃、挪用甲方财物')
    doc.add_paragraph('- 其他严重违反规章制度的行为')

    # 第六条：劳动保护
    doc.add_heading('第六条 劳动保护', level=2)
    doc.add_paragraph('第18款 工作条件')
    doc.add_paragraph('甲方应提供符合安全卫生的工作环境。')

    doc.add_paragraph('第19款 劳动保护用品')
    doc.add_paragraph('甲方提供必要的劳动保护用品：')
    doc.add_paragraph('- □ 工作服')
    doc.add_paragraph('- □ 防护手套')
    doc.add_paragraph('- □ 其他：____________________')

    # 第七条：合同解除
    doc.add_heading('第七条 合同解除', level=2)
    doc.add_paragraph('第22款 甲方解除合同')
    doc.add_paragraph('1. 乙方试用期不符合录用条件')
    doc.add_paragraph('2. 乙方严重违反规章制度')
    doc.add_paragraph('3. 乙方严重失职，给甲方造成重大损害')
    doc.add_paragraph('4. 乙方同时与其他用人单位建立劳动关系')
    doc.add_paragraph('5. 被依法追究刑事责任')

    doc.add_paragraph('第24款 经济补偿')
    doc.add_paragraph('因甲方原因解除合同的，按照法律规定支付经济补偿：')
    doc.add_paragraph('- 工作满 1 年，支付 1 个月工资')
    doc.add_paragraph('- 工作不满 6 个月，支付半个月工资')
    p = doc.add_paragraph()
    p.add_run('"突然离职"不享受经济补偿。').bold = True

    # 第八条：争议解决
    doc.add_heading('第八条 争议解决', level=2)
    doc.add_paragraph('第27款 协商解决')
    doc.add_paragraph('发生劳动争议，双方先协商解决。')

    doc.add_paragraph('第28款 调解仲裁')
    doc.add_paragraph('协商不成的：')
    doc.add_paragraph('1. 向劳动争议调解委员会申请调解')
    doc.add_paragraph('2. 向劳动争议仲裁委员会申请仲裁')
    doc.add_paragraph('3. 对仲裁裁决不服的，向人民法院提起诉讼')

    # 第九条：其他
    doc.add_heading('第九条 其他', level=2)
    doc.add_paragraph('第29款 通知送达')
    doc.add_paragraph('甲方的通知送达至：______________________________')
    doc.add_paragraph('乙方的通知送达至：______________________________')

    doc.add_paragraph('第30款 生效')
    doc.add_paragraph('本合同一式两份，甲乙双方各执一份，自双方签字（盖章）之日起生效。')

    # 签署部分
    doc.add_page_break()
    doc.add_paragraph()
    doc.add_paragraph()

    signing = doc.add_paragraph()
    signing.alignment = WD_ALIGN_PARAGRAPH.CENTER
    signing.add_run('签署').font.size = Pt(14)
    signing.add_run('\n\n').font.size = Pt(14)

    p = doc.add_paragraph()
    p.add_run('甲方（盖章）：________________').font.size = Pt(12)
    p = doc.add_paragraph()
    p.add_run('法定代表人（签字）：________________').font.size = Pt(12)
    p = doc.add_paragraph()
    p.add_run('日期：______年__月__日').font.size = Pt(12)

    doc.add_paragraph()
    doc.add_paragraph()

    p = doc.add_paragraph()
    p.add_run('乙方（签字）：________________').font.size = Pt(12)
    p = doc.add_paragraph()
    p.add_run('日期：______年__月__日').font.size = Pt(12)

    # 添加说明页
    doc.add_page_break()

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run('重要提示').font.size = Pt(16)
    p.add_run('\n\n').font.size = Pt(16)

    doc.add_heading('法律风险提醒', level=2)

    doc.add_paragraph('1. 关于"扣发工资"')
    doc.add_paragraph('   - 劳动法规定，员工离职应结清全部工资')
    doc.add_paragraph('   - 即使员工突然离职，也不能扣发工资')
    doc.add_paragraph('   - 建议：可以要求赔偿损失，但不能直接扣工资')

    doc.add_paragraph('2. 关于"竞业限制"')
    doc.add_paragraph('   - 夜场普通员工一般不适用竞业限制')
    doc.add_paragraph('   - 如果约定竞业限制，必须支付补偿金')

    doc.add_paragraph('3. 关于社保')
    doc.add_paragraph('   - 用人单位必须为员工缴纳社保')
    doc.add_paragraph('   - 员工自愿放弃社保的协议可能无效')
    doc.add_paragraph('   - 建议缴纳社保，或购买商业保险')

    doc.add_heading('建议', level=2)

    doc.add_paragraph('1. 离职违约金不宜过高（建议不超过 1 个月工资）')
    doc.add_paragraph('2. 试用期建议 1-2 个月')
    doc.add_paragraph('3. 建立员工档案，记录出勤、表现')
    doc.add_paragraph('4. 保存证据：离职申请、交接清单、违纪记录')

    doc.add_heading('免责声明', level=2)

    p = doc.add_paragraph()
    p.add_run('本合同模板仅供参考，不构成法律意见。').bold = True
    doc.add_paragraph('各地劳动法规定不同，请根据实际情况调整。')
    doc.add_paragraph('建议在使用前咨询专业律师，确保符合当地法律法规。')

    # 保存文档
    filename = '/workspace/projects/workspace/劳动合同-夜场服务人员版.docx'
    doc.save(filename)
    print(f'文档已保存: {filename}')
    return filename

if __name__ == '__main__':
    create_contract()
