<Global.Microsoft.VisualBasic.CompilerServices.DesignerGenerated()> _
Partial Class frmIVFmed
    Inherits System.Windows.Forms.Form

    'Form overrides dispose to clean up the component list.
    <System.Diagnostics.DebuggerNonUserCode()> _
    Protected Overrides Sub Dispose(ByVal disposing As Boolean)
        Try
            If disposing AndAlso components IsNot Nothing Then
                components.Dispose()
            End If
        Finally
            MyBase.Dispose(disposing)
        End Try
    End Sub

    'Required by the Windows Form Designer
    Private components As System.ComponentModel.IContainer

    'NOTE: The following procedure is required by the Windows Form Designer
    'It can be modified using the Windows Form Designer.  
    'Do not modify it using the code editor.
    <System.Diagnostics.DebuggerStepThrough()> _
    Private Sub InitializeComponent()
        Me.btnSave = New System.Windows.Forms.Button
        Me.Label2 = New System.Windows.Forms.Label
        Me.txtBottle = New System.Windows.Forms.TextBox
        Me.Label3 = New System.Windows.Forms.Label
        Me.txtKindSol = New System.Windows.Forms.TextBox
        Me.Label4 = New System.Windows.Forms.Label
        Me.txtIVFamount = New System.Windows.Forms.TextBox
        Me.Label5 = New System.Windows.Forms.Label
        Me.txtMedication = New System.Windows.Forms.TextBox
        Me.Label6 = New System.Windows.Forms.Label
        Me.txtIVrate = New System.Windows.Forms.TextBox
        Me.Label7 = New System.Windows.Forms.Label
        Me.Label8 = New System.Windows.Forms.Label
        Me.txtnurse2 = New System.Windows.Forms.TextBox
        Me.txtNurse1 = New System.Windows.Forms.TextBox
        Me.Label9 = New System.Windows.Forms.Label
        Me.txtivfRemarks = New System.Windows.Forms.TextBox
        Me.dtpDate = New System.Windows.Forms.DateTimePicker
        Me.dtpStartTime = New System.Windows.Forms.DateTimePicker
        Me.dtpEndTime = New System.Windows.Forms.DateTimePicker
        Me.Label10 = New System.Windows.Forms.Label
        Me.Label11 = New System.Windows.Forms.Label
        Me.Label12 = New System.Windows.Forms.Label
        Me.lblAdmitting = New System.Windows.Forms.Label
        Me.lblCaseNum = New System.Windows.Forms.Label
        Me.Panel1 = New System.Windows.Forms.Panel
        Me.dtpupdate_startTime = New System.Windows.Forms.TextBox
        Me.Label20 = New System.Windows.Forms.Label
        Me.txtupdate_Medication = New System.Windows.Forms.TextBox
        Me.txtupdate_Nurse = New System.Windows.Forms.TextBox
        Me.Label13 = New System.Windows.Forms.Label
        Me.Label14 = New System.Windows.Forms.Label
        Me.txtupdate_KindSol = New System.Windows.Forms.TextBox
        Me.Label15 = New System.Windows.Forms.Label
        Me.txtupdate_Amount = New System.Windows.Forms.TextBox
        Me.Label16 = New System.Windows.Forms.Label
        Me.Label17 = New System.Windows.Forms.Label
        Me.txtupdate_rate = New System.Windows.Forms.TextBox
        Me.Label18 = New System.Windows.Forms.Label
        Me.txtupdate_bottle = New System.Windows.Forms.TextBox
        Me.Label19 = New System.Windows.Forms.Label
        Me.lblIVFID = New System.Windows.Forms.Label
        Me.btnclose = New System.Windows.Forms.Button
        Me.btnUpdate = New System.Windows.Forms.Button
        Me.Panel2 = New System.Windows.Forms.Panel
        Me.Label1 = New System.Windows.Forms.Label
        Me.FlowLayoutPanel1 = New System.Windows.Forms.FlowLayoutPanel
        Me.Panel1.SuspendLayout()
        Me.Panel2.SuspendLayout()
        Me.FlowLayoutPanel1.SuspendLayout()
        Me.SuspendLayout()
        '
        'btnSave
        '
        Me.btnSave.Location = New System.Drawing.Point(349, 240)
        Me.btnSave.Name = "btnSave"
        Me.btnSave.Size = New System.Drawing.Size(75, 28)
        Me.btnSave.TabIndex = 1
        Me.btnSave.Text = "Save"
        Me.btnSave.UseVisualStyleBackColor = True
        '
        'Label2
        '
        Me.Label2.AutoSize = True
        Me.Label2.Location = New System.Drawing.Point(24, 114)
        Me.Label2.Name = "Label2"
        Me.Label2.Size = New System.Drawing.Size(80, 13)
        Me.Label2.TabIndex = 2
        Me.Label2.Text = "Bottle Number :"
        '
        'txtBottle
        '
        Me.txtBottle.Location = New System.Drawing.Point(110, 111)
        Me.txtBottle.Name = "txtBottle"
        Me.txtBottle.Size = New System.Drawing.Size(98, 20)
        Me.txtBottle.TabIndex = 3
        '
        'Label3
        '
        Me.Label3.AutoSize = True
        Me.Label3.Location = New System.Drawing.Point(17, 140)
        Me.Label3.Name = "Label3"
        Me.Label3.Size = New System.Drawing.Size(87, 13)
        Me.Label3.TabIndex = 2
        Me.Label3.Text = "Kind of Solution :"
        '
        'txtKindSol
        '
        Me.txtKindSol.Location = New System.Drawing.Point(110, 137)
        Me.txtKindSol.Name = "txtKindSol"
        Me.txtKindSol.Size = New System.Drawing.Size(316, 20)
        Me.txtKindSol.TabIndex = 3
        '
        'Label4
        '
        Me.Label4.AutoSize = True
        Me.Label4.Location = New System.Drawing.Point(55, 166)
        Me.Label4.Name = "Label4"
        Me.Label4.Size = New System.Drawing.Size(49, 13)
        Me.Label4.TabIndex = 2
        Me.Label4.Text = "Amount :"
        '
        'txtIVFamount
        '
        Me.txtIVFamount.Location = New System.Drawing.Point(110, 163)
        Me.txtIVFamount.Name = "txtIVFamount"
        Me.txtIVFamount.Size = New System.Drawing.Size(98, 20)
        Me.txtIVFamount.TabIndex = 3
        '
        'Label5
        '
        Me.Label5.AutoSize = True
        Me.Label5.Location = New System.Drawing.Point(284, 166)
        Me.Label5.Name = "Label5"
        Me.Label5.Size = New System.Drawing.Size(36, 13)
        Me.Label5.TabIndex = 2
        Me.Label5.Text = "Rate :"
        '
        'txtMedication
        '
        Me.txtMedication.Location = New System.Drawing.Point(110, 189)
        Me.txtMedication.Name = "txtMedication"
        Me.txtMedication.Size = New System.Drawing.Size(316, 20)
        Me.txtMedication.TabIndex = 3
        '
        'Label6
        '
        Me.Label6.AutoSize = True
        Me.Label6.Location = New System.Drawing.Point(198, 216)
        Me.Label6.Name = "Label6"
        Me.Label6.Size = New System.Drawing.Size(41, 13)
        Me.Label6.TabIndex = 2
        Me.Label6.Text = "Nurse :"
        '
        'txtIVrate
        '
        Me.txtIVrate.Location = New System.Drawing.Point(326, 163)
        Me.txtIVrate.Name = "txtIVrate"
        Me.txtIVrate.Size = New System.Drawing.Size(98, 20)
        Me.txtIVrate.TabIndex = 3
        '
        'Label7
        '
        Me.Label7.AutoSize = True
        Me.Label7.Location = New System.Drawing.Point(43, 221)
        Me.Label7.Name = "Label7"
        Me.Label7.Size = New System.Drawing.Size(61, 13)
        Me.Label7.TabIndex = 2
        Me.Label7.Text = "Start Time :"
        '
        'Label8
        '
        Me.Label8.AutoSize = True
        Me.Label8.Location = New System.Drawing.Point(199, 221)
        Me.Label8.Name = "Label8"
        Me.Label8.Size = New System.Drawing.Size(41, 13)
        Me.Label8.TabIndex = 2
        Me.Label8.Text = "Nurse :"
        '
        'txtnurse2
        '
        Me.txtnurse2.Location = New System.Drawing.Point(245, 216)
        Me.txtnurse2.Name = "txtnurse2"
        Me.txtnurse2.Size = New System.Drawing.Size(181, 20)
        Me.txtnurse2.TabIndex = 3
        '
        'txtNurse1
        '
        Me.txtNurse1.Location = New System.Drawing.Point(246, 214)
        Me.txtNurse1.Name = "txtNurse1"
        Me.txtNurse1.Size = New System.Drawing.Size(180, 20)
        Me.txtNurse1.TabIndex = 3
        '
        'Label9
        '
        Me.Label9.AutoSize = True
        Me.Label9.Location = New System.Drawing.Point(46, 216)
        Me.Label9.Name = "Label9"
        Me.Label9.Size = New System.Drawing.Size(58, 13)
        Me.Label9.TabIndex = 2
        Me.Label9.Text = "End Time :"
        '
        'txtivfRemarks
        '
        Me.txtivfRemarks.Location = New System.Drawing.Point(110, 265)
        Me.txtivfRemarks.Name = "txtivfRemarks"
        Me.txtivfRemarks.Size = New System.Drawing.Size(316, 20)
        Me.txtivfRemarks.TabIndex = 3
        '
        'dtpDate
        '
        Me.dtpDate.Format = System.Windows.Forms.DateTimePickerFormat.[Short]
        Me.dtpDate.Location = New System.Drawing.Point(110, 239)
        Me.dtpDate.Name = "dtpDate"
        Me.dtpDate.Size = New System.Drawing.Size(109, 20)
        Me.dtpDate.TabIndex = 4
        '
        'dtpStartTime
        '
        Me.dtpStartTime.Format = System.Windows.Forms.DateTimePickerFormat.Time
        Me.dtpStartTime.Location = New System.Drawing.Point(110, 215)
        Me.dtpStartTime.Name = "dtpStartTime"
        Me.dtpStartTime.Size = New System.Drawing.Size(83, 20)
        Me.dtpStartTime.TabIndex = 4
        '
        'dtpEndTime
        '
        Me.dtpEndTime.Format = System.Windows.Forms.DateTimePickerFormat.Time
        Me.dtpEndTime.Location = New System.Drawing.Point(110, 213)
        Me.dtpEndTime.Name = "dtpEndTime"
        Me.dtpEndTime.Size = New System.Drawing.Size(83, 20)
        Me.dtpEndTime.TabIndex = 4
        '
        'Label10
        '
        Me.Label10.AutoSize = True
        Me.Label10.Location = New System.Drawing.Point(38, 189)
        Me.Label10.Name = "Label10"
        Me.Label10.Size = New System.Drawing.Size(65, 13)
        Me.Label10.TabIndex = 2
        Me.Label10.Text = "Medication :"
        '
        'Label11
        '
        Me.Label11.AutoSize = True
        Me.Label11.Location = New System.Drawing.Point(48, 268)
        Me.Label11.Name = "Label11"
        Me.Label11.Size = New System.Drawing.Size(55, 13)
        Me.Label11.TabIndex = 5
        Me.Label11.Text = "Remarks :"
        '
        'Label12
        '
        Me.Label12.AutoSize = True
        Me.Label12.Location = New System.Drawing.Point(46, 245)
        Me.Label12.Name = "Label12"
        Me.Label12.Size = New System.Drawing.Size(58, 13)
        Me.Label12.TabIndex = 6
        Me.Label12.Text = "End Date :"
        '
        'lblAdmitting
        '
        Me.lblAdmitting.AutoSize = True
        Me.lblAdmitting.Location = New System.Drawing.Point(378, 118)
        Me.lblAdmitting.Name = "lblAdmitting"
        Me.lblAdmitting.Size = New System.Drawing.Size(39, 13)
        Me.lblAdmitting.TabIndex = 9
        Me.lblAdmitting.Text = "Label7"
        Me.lblAdmitting.Visible = False
        '
        'lblCaseNum
        '
        Me.lblCaseNum.AutoSize = True
        Me.lblCaseNum.Location = New System.Drawing.Point(378, 91)
        Me.lblCaseNum.Name = "lblCaseNum"
        Me.lblCaseNum.Size = New System.Drawing.Size(39, 13)
        Me.lblCaseNum.TabIndex = 8
        Me.lblCaseNum.Text = "Label7"
        Me.lblCaseNum.Visible = False
        '
        'Panel1
        '
        Me.Panel1.Controls.Add(Me.dtpupdate_startTime)
        Me.Panel1.Controls.Add(Me.Label20)
        Me.Panel1.Controls.Add(Me.txtupdate_Medication)
        Me.Panel1.Controls.Add(Me.txtupdate_Nurse)
        Me.Panel1.Controls.Add(Me.Label13)
        Me.Panel1.Controls.Add(Me.Label14)
        Me.Panel1.Controls.Add(Me.txtupdate_KindSol)
        Me.Panel1.Controls.Add(Me.Label15)
        Me.Panel1.Controls.Add(Me.txtupdate_Amount)
        Me.Panel1.Controls.Add(Me.Label16)
        Me.Panel1.Controls.Add(Me.Label17)
        Me.Panel1.Controls.Add(Me.txtupdate_rate)
        Me.Panel1.Controls.Add(Me.Label18)
        Me.Panel1.Controls.Add(Me.txtupdate_bottle)
        Me.Panel1.Controls.Add(Me.Label19)
        Me.Panel1.Controls.Add(Me.lblIVFID)
        Me.Panel1.Controls.Add(Me.btnclose)
        Me.Panel1.Controls.Add(Me.btnUpdate)
        Me.Panel1.Controls.Add(Me.Label12)
        Me.Panel1.Controls.Add(Me.Label11)
        Me.Panel1.Controls.Add(Me.dtpDate)
        Me.Panel1.Controls.Add(Me.txtivfRemarks)
        Me.Panel1.Controls.Add(Me.dtpEndTime)
        Me.Panel1.Controls.Add(Me.Label9)
        Me.Panel1.Controls.Add(Me.Label6)
        Me.Panel1.Controls.Add(Me.txtnurse2)
        Me.Panel1.Location = New System.Drawing.Point(3, 3)
        Me.Panel1.Name = "Panel1"
        Me.Panel1.Size = New System.Drawing.Size(469, 348)
        Me.Panel1.TabIndex = 10
        '
        'dtpupdate_startTime
        '
        Me.dtpupdate_startTime.Location = New System.Drawing.Point(109, 186)
        Me.dtpupdate_startTime.Name = "dtpupdate_startTime"
        Me.dtpupdate_startTime.Size = New System.Drawing.Size(84, 20)
        Me.dtpupdate_startTime.TabIndex = 28
        '
        'Label20
        '
        Me.Label20.Dock = System.Windows.Forms.DockStyle.Top
        Me.Label20.Font = New System.Drawing.Font("Microsoft Sans Serif", 20.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label20.Location = New System.Drawing.Point(0, 0)
        Me.Label20.Name = "Label20"
        Me.Label20.Size = New System.Drawing.Size(469, 44)
        Me.Label20.TabIndex = 27
        Me.Label20.Text = "Upate IVF Medication Record"
        Me.Label20.TextAlign = System.Drawing.ContentAlignment.TopCenter
        '
        'txtupdate_Medication
        '
        Me.txtupdate_Medication.Location = New System.Drawing.Point(110, 157)
        Me.txtupdate_Medication.Name = "txtupdate_Medication"
        Me.txtupdate_Medication.Size = New System.Drawing.Size(316, 20)
        Me.txtupdate_Medication.TabIndex = 22
        '
        'txtupdate_Nurse
        '
        Me.txtupdate_Nurse.Location = New System.Drawing.Point(246, 182)
        Me.txtupdate_Nurse.Name = "txtupdate_Nurse"
        Me.txtupdate_Nurse.Size = New System.Drawing.Size(180, 20)
        Me.txtupdate_Nurse.TabIndex = 25
        '
        'Label13
        '
        Me.Label13.AutoSize = True
        Me.Label13.Location = New System.Drawing.Point(38, 157)
        Me.Label13.Name = "Label13"
        Me.Label13.Size = New System.Drawing.Size(65, 13)
        Me.Label13.TabIndex = 19
        Me.Label13.Text = "Medication :"
        '
        'Label14
        '
        Me.Label14.AutoSize = True
        Me.Label14.Location = New System.Drawing.Point(284, 134)
        Me.Label14.Name = "Label14"
        Me.Label14.Size = New System.Drawing.Size(36, 13)
        Me.Label14.TabIndex = 17
        Me.Label14.Text = "Rate :"
        '
        'txtupdate_KindSol
        '
        Me.txtupdate_KindSol.Location = New System.Drawing.Point(110, 105)
        Me.txtupdate_KindSol.Name = "txtupdate_KindSol"
        Me.txtupdate_KindSol.Size = New System.Drawing.Size(316, 20)
        Me.txtupdate_KindSol.TabIndex = 23
        '
        'Label15
        '
        Me.Label15.AutoSize = True
        Me.Label15.Location = New System.Drawing.Point(199, 189)
        Me.Label15.Name = "Label15"
        Me.Label15.Size = New System.Drawing.Size(41, 13)
        Me.Label15.TabIndex = 18
        Me.Label15.Text = "Nurse :"
        '
        'txtupdate_Amount
        '
        Me.txtupdate_Amount.Location = New System.Drawing.Point(110, 131)
        Me.txtupdate_Amount.Name = "txtupdate_Amount"
        Me.txtupdate_Amount.Size = New System.Drawing.Size(98, 20)
        Me.txtupdate_Amount.TabIndex = 24
        '
        'Label16
        '
        Me.Label16.AutoSize = True
        Me.Label16.Location = New System.Drawing.Point(43, 189)
        Me.Label16.Name = "Label16"
        Me.Label16.Size = New System.Drawing.Size(61, 13)
        Me.Label16.TabIndex = 13
        Me.Label16.Text = "Start Time :"
        '
        'Label17
        '
        Me.Label17.AutoSize = True
        Me.Label17.Location = New System.Drawing.Point(17, 108)
        Me.Label17.Name = "Label17"
        Me.Label17.Size = New System.Drawing.Size(87, 13)
        Me.Label17.TabIndex = 16
        Me.Label17.Text = "Kind of Solution :"
        '
        'txtupdate_rate
        '
        Me.txtupdate_rate.Location = New System.Drawing.Point(326, 131)
        Me.txtupdate_rate.Name = "txtupdate_rate"
        Me.txtupdate_rate.Size = New System.Drawing.Size(98, 20)
        Me.txtupdate_rate.TabIndex = 20
        '
        'Label18
        '
        Me.Label18.AutoSize = True
        Me.Label18.Location = New System.Drawing.Point(55, 134)
        Me.Label18.Name = "Label18"
        Me.Label18.Size = New System.Drawing.Size(49, 13)
        Me.Label18.TabIndex = 15
        Me.Label18.Text = "Amount :"
        '
        'txtupdate_bottle
        '
        Me.txtupdate_bottle.Location = New System.Drawing.Point(110, 79)
        Me.txtupdate_bottle.Name = "txtupdate_bottle"
        Me.txtupdate_bottle.Size = New System.Drawing.Size(98, 20)
        Me.txtupdate_bottle.TabIndex = 21
        '
        'Label19
        '
        Me.Label19.AutoSize = True
        Me.Label19.Location = New System.Drawing.Point(24, 82)
        Me.Label19.Name = "Label19"
        Me.Label19.Size = New System.Drawing.Size(80, 13)
        Me.Label19.TabIndex = 14
        Me.Label19.Text = "Bottle Number :"
        '
        'lblIVFID
        '
        Me.lblIVFID.AutoSize = True
        Me.lblIVFID.ForeColor = System.Drawing.SystemColors.Control
        Me.lblIVFID.Location = New System.Drawing.Point(376, 55)
        Me.lblIVFID.Name = "lblIVFID"
        Me.lblIVFID.Size = New System.Drawing.Size(39, 13)
        Me.lblIVFID.TabIndex = 12
        Me.lblIVFID.Text = "Label7"
        '
        'btnclose
        '
        Me.btnclose.Location = New System.Drawing.Point(270, 291)
        Me.btnclose.Name = "btnclose"
        Me.btnclose.Size = New System.Drawing.Size(75, 28)
        Me.btnclose.TabIndex = 7
        Me.btnclose.Text = "Close"
        Me.btnclose.UseVisualStyleBackColor = True
        '
        'btnUpdate
        '
        Me.btnUpdate.Location = New System.Drawing.Point(351, 291)
        Me.btnUpdate.Name = "btnUpdate"
        Me.btnUpdate.Size = New System.Drawing.Size(75, 28)
        Me.btnUpdate.TabIndex = 7
        Me.btnUpdate.Text = "Save"
        Me.btnUpdate.UseVisualStyleBackColor = True
        '
        'Panel2
        '
        Me.Panel2.Controls.Add(Me.Label1)
        Me.Panel2.Controls.Add(Me.dtpStartTime)
        Me.Panel2.Controls.Add(Me.txtMedication)
        Me.Panel2.Controls.Add(Me.btnSave)
        Me.Panel2.Controls.Add(Me.lblCaseNum)
        Me.Panel2.Controls.Add(Me.lblAdmitting)
        Me.Panel2.Controls.Add(Me.txtNurse1)
        Me.Panel2.Controls.Add(Me.Label10)
        Me.Panel2.Controls.Add(Me.Label5)
        Me.Panel2.Controls.Add(Me.txtKindSol)
        Me.Panel2.Controls.Add(Me.Label8)
        Me.Panel2.Controls.Add(Me.txtIVFamount)
        Me.Panel2.Controls.Add(Me.Label7)
        Me.Panel2.Controls.Add(Me.Label3)
        Me.Panel2.Controls.Add(Me.txtIVrate)
        Me.Panel2.Controls.Add(Me.Label4)
        Me.Panel2.Controls.Add(Me.txtBottle)
        Me.Panel2.Controls.Add(Me.Label2)
        Me.Panel2.Location = New System.Drawing.Point(3, 357)
        Me.Panel2.Name = "Panel2"
        Me.Panel2.Size = New System.Drawing.Size(469, 300)
        Me.Panel2.TabIndex = 11
        '
        'Label1
        '
        Me.Label1.Dock = System.Windows.Forms.DockStyle.Top
        Me.Label1.Font = New System.Drawing.Font("Microsoft Sans Serif", 20.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label1.Location = New System.Drawing.Point(0, 0)
        Me.Label1.Name = "Label1"
        Me.Label1.Size = New System.Drawing.Size(469, 44)
        Me.Label1.TabIndex = 10
        Me.Label1.Text = "New IVF Medication Record"
        Me.Label1.TextAlign = System.Drawing.ContentAlignment.TopCenter
        '
        'FlowLayoutPanel1
        '
        Me.FlowLayoutPanel1.Controls.Add(Me.Panel1)
        Me.FlowLayoutPanel1.Controls.Add(Me.Panel2)
        Me.FlowLayoutPanel1.Dock = System.Windows.Forms.DockStyle.Fill
        Me.FlowLayoutPanel1.Location = New System.Drawing.Point(0, 0)
        Me.FlowLayoutPanel1.Name = "FlowLayoutPanel1"
        Me.FlowLayoutPanel1.Size = New System.Drawing.Size(472, 333)
        Me.FlowLayoutPanel1.TabIndex = 12
        '
        'frmIVFmed
        '
        Me.AutoScaleDimensions = New System.Drawing.SizeF(6.0!, 13.0!)
        Me.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font
        Me.ClientSize = New System.Drawing.Size(472, 333)
        Me.Controls.Add(Me.FlowLayoutPanel1)
        Me.Name = "frmIVFmed"
        Me.ShowIcon = False
        Me.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen
        Me.Panel1.ResumeLayout(False)
        Me.Panel1.PerformLayout()
        Me.Panel2.ResumeLayout(False)
        Me.Panel2.PerformLayout()
        Me.FlowLayoutPanel1.ResumeLayout(False)
        Me.ResumeLayout(False)

    End Sub
    Friend WithEvents btnSave As System.Windows.Forms.Button
    Friend WithEvents Label2 As System.Windows.Forms.Label
    Friend WithEvents txtBottle As System.Windows.Forms.TextBox
    Friend WithEvents Label3 As System.Windows.Forms.Label
    Friend WithEvents txtKindSol As System.Windows.Forms.TextBox
    Friend WithEvents Label4 As System.Windows.Forms.Label
    Friend WithEvents txtIVFamount As System.Windows.Forms.TextBox
    Friend WithEvents Label5 As System.Windows.Forms.Label
    Friend WithEvents txtMedication As System.Windows.Forms.TextBox
    Friend WithEvents Label6 As System.Windows.Forms.Label
    Friend WithEvents txtIVrate As System.Windows.Forms.TextBox
    Friend WithEvents Label7 As System.Windows.Forms.Label
    Friend WithEvents Label8 As System.Windows.Forms.Label
    Friend WithEvents txtnurse2 As System.Windows.Forms.TextBox
    Friend WithEvents txtNurse1 As System.Windows.Forms.TextBox
    Friend WithEvents Label9 As System.Windows.Forms.Label
    Friend WithEvents txtivfRemarks As System.Windows.Forms.TextBox
    Friend WithEvents dtpDate As System.Windows.Forms.DateTimePicker
    Friend WithEvents dtpStartTime As System.Windows.Forms.DateTimePicker
    Friend WithEvents dtpEndTime As System.Windows.Forms.DateTimePicker
    Friend WithEvents Label10 As System.Windows.Forms.Label
    Friend WithEvents Label11 As System.Windows.Forms.Label
    Friend WithEvents Label12 As System.Windows.Forms.Label
    Friend WithEvents lblAdmitting As System.Windows.Forms.Label
    Friend WithEvents lblCaseNum As System.Windows.Forms.Label
    Friend WithEvents Panel1 As System.Windows.Forms.Panel
    Friend WithEvents Panel2 As System.Windows.Forms.Panel
    Friend WithEvents FlowLayoutPanel1 As System.Windows.Forms.FlowLayoutPanel
    Friend WithEvents btnUpdate As System.Windows.Forms.Button
    Friend WithEvents Label1 As System.Windows.Forms.Label
    Friend WithEvents lblIVFID As System.Windows.Forms.Label
    Friend WithEvents Label20 As System.Windows.Forms.Label
    Friend WithEvents txtupdate_Medication As System.Windows.Forms.TextBox
    Friend WithEvents txtupdate_Nurse As System.Windows.Forms.TextBox
    Friend WithEvents Label13 As System.Windows.Forms.Label
    Friend WithEvents Label14 As System.Windows.Forms.Label
    Friend WithEvents txtupdate_KindSol As System.Windows.Forms.TextBox
    Friend WithEvents Label15 As System.Windows.Forms.Label
    Friend WithEvents txtupdate_Amount As System.Windows.Forms.TextBox
    Friend WithEvents Label16 As System.Windows.Forms.Label
    Friend WithEvents Label17 As System.Windows.Forms.Label
    Friend WithEvents txtupdate_rate As System.Windows.Forms.TextBox
    Friend WithEvents Label18 As System.Windows.Forms.Label
    Friend WithEvents txtupdate_bottle As System.Windows.Forms.TextBox
    Friend WithEvents Label19 As System.Windows.Forms.Label
    Friend WithEvents dtpupdate_startTime As System.Windows.Forms.TextBox
    Friend WithEvents btnclose As System.Windows.Forms.Button
End Class
