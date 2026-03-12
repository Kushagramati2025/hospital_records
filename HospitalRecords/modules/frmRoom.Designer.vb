<Global.Microsoft.VisualBasic.CompilerServices.DesignerGenerated()> _
Partial Class frmRoom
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
        Me.Label1 = New System.Windows.Forms.Label
        Me.txtROOM = New System.Windows.Forms.TextBox
        Me.Label2 = New System.Windows.Forms.Label
        Me.TXTBED = New System.Windows.Forms.TextBox
        Me.Label3 = New System.Windows.Forms.Label
        Me.Label4 = New System.Windows.Forms.Label
        Me.BTNSAVE = New System.Windows.Forms.Button
        Me.BTNCLOSE = New System.Windows.Forms.Button
        Me.LBLTITLE = New System.Windows.Forms.Label
        Me.CBOTYPE = New System.Windows.Forms.ComboBox
        Me.Label6 = New System.Windows.Forms.Label
        Me.TXTROOMID = New System.Windows.Forms.TextBox
        Me.lblroomid = New System.Windows.Forms.Label
        Me.btnlist = New System.Windows.Forms.Button
        Me.TXTDIAGNOSIS = New System.Windows.Forms.RichTextBox
        Me.TXTSTATION = New System.Windows.Forms.TextBox
        Me.txtdoctoexpert = New System.Windows.Forms.Label
        Me.txtDrExperties = New System.Windows.Forms.ComboBox
        Me.txtPrice = New System.Windows.Forms.TextBox
        Me.Label7 = New System.Windows.Forms.Label
        Me.Panel1 = New System.Windows.Forms.Panel
        Me.FlowLayoutPanel1 = New System.Windows.Forms.FlowLayoutPanel
        Me.Label8 = New System.Windows.Forms.Label
        Me.Panel1.SuspendLayout()
        Me.FlowLayoutPanel1.SuspendLayout()
        Me.SuspendLayout()
        '
        'Label1
        '
        Me.Label1.AutoSize = True
        Me.Label1.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label1.Location = New System.Drawing.Point(75, 6)
        Me.Label1.Name = "Label1"
        Me.Label1.Size = New System.Drawing.Size(50, 15)
        Me.Label1.TabIndex = 0
        Me.Label1.Text = "Name ::"
        '
        'txtROOM
        '
        Me.txtROOM.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtROOM.Location = New System.Drawing.Point(131, 3)
        Me.txtROOM.Name = "txtROOM"
        Me.txtROOM.Size = New System.Drawing.Size(341, 21)
        Me.txtROOM.TabIndex = 1
        '
        'Label2
        '
        Me.Label2.AutoSize = True
        Me.Label2.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label2.Location = New System.Drawing.Point(23, 33)
        Me.Label2.Name = "Label2"
        Me.Label2.Size = New System.Drawing.Size(102, 15)
        Me.Label2.TabIndex = 0
        Me.Label2.Text = "Number of Beds::"
        '
        'TXTBED
        '
        Me.TXTBED.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.TXTBED.Location = New System.Drawing.Point(131, 30)
        Me.TXTBED.Name = "TXTBED"
        Me.TXTBED.Size = New System.Drawing.Size(101, 21)
        Me.TXTBED.TabIndex = 2
        '
        'Label3
        '
        Me.Label3.AutoSize = True
        Me.Label3.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label3.Location = New System.Drawing.Point(46, 60)
        Me.Label3.Name = "Label3"
        Me.Label3.Size = New System.Drawing.Size(78, 15)
        Me.Label3.TabIndex = 0
        Me.Label3.Text = "Description ::"
        '
        'Label4
        '
        Me.Label4.AutoSize = True
        Me.Label4.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label4.Location = New System.Drawing.Point(3, 29)
        Me.Label4.Name = "Label4"
        Me.Label4.Size = New System.Drawing.Size(87, 15)
        Me.Label4.TabIndex = 0
        Me.Label4.Text = "           Station ::"
        '
        'BTNSAVE
        '
        Me.BTNSAVE.AutoSize = True
        Me.BTNSAVE.Font = New System.Drawing.Font("Microsoft Sans Serif", 10.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.BTNSAVE.Location = New System.Drawing.Point(355, 357)
        Me.BTNSAVE.Name = "BTNSAVE"
        Me.BTNSAVE.Size = New System.Drawing.Size(76, 31)
        Me.BTNSAVE.TabIndex = 6
        Me.BTNSAVE.Text = "Save"
        Me.BTNSAVE.UseVisualStyleBackColor = True
        '
        'BTNCLOSE
        '
        Me.BTNCLOSE.AutoSize = True
        Me.BTNCLOSE.Font = New System.Drawing.Font("Microsoft Sans Serif", 10.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.BTNCLOSE.Location = New System.Drawing.Point(524, 357)
        Me.BTNCLOSE.Name = "BTNCLOSE"
        Me.BTNCLOSE.Size = New System.Drawing.Size(76, 31)
        Me.BTNCLOSE.TabIndex = 7
        Me.BTNCLOSE.Text = "Close"
        Me.BTNCLOSE.UseVisualStyleBackColor = True
        '
        'LBLTITLE
        '
        Me.LBLTITLE.AutoSize = True
        Me.LBLTITLE.Font = New System.Drawing.Font("Microsoft Sans Serif", 19.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.LBLTITLE.Location = New System.Drawing.Point(163, 26)
        Me.LBLTITLE.Name = "LBLTITLE"
        Me.LBLTITLE.Size = New System.Drawing.Size(295, 30)
        Me.LBLTITLE.TabIndex = 3
        Me.LBLTITLE.Text = "Add New Room / Ward"
        '
        'CBOTYPE
        '
        Me.CBOTYPE.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.CBOTYPE.FormattingEnabled = True
        Me.CBOTYPE.Items.AddRange(New Object() {"Private", "Ward"})
        Me.CBOTYPE.Location = New System.Drawing.Point(144, 84)
        Me.CBOTYPE.Name = "CBOTYPE"
        Me.CBOTYPE.Size = New System.Drawing.Size(341, 23)
        Me.CBOTYPE.TabIndex = 5
        Me.CBOTYPE.Text = "----Select-----"
        '
        'Label6
        '
        Me.Label6.AutoSize = True
        Me.Label6.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label6.Location = New System.Drawing.Point(96, 87)
        Me.Label6.Name = "Label6"
        Me.Label6.Size = New System.Drawing.Size(42, 15)
        Me.Label6.TabIndex = 0
        Me.Label6.Text = "Type ::"
        '
        'TXTROOMID
        '
        Me.TXTROOMID.Enabled = False
        Me.TXTROOMID.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.TXTROOMID.Location = New System.Drawing.Point(144, 84)
        Me.TXTROOMID.Name = "TXTROOMID"
        Me.TXTROOMID.Size = New System.Drawing.Size(341, 21)
        Me.TXTROOMID.TabIndex = 0
        Me.TXTROOMID.Visible = False
        '
        'lblroomid
        '
        Me.lblroomid.AutoSize = True
        Me.lblroomid.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.lblroomid.Location = New System.Drawing.Point(112, 87)
        Me.lblroomid.Name = "lblroomid"
        Me.lblroomid.Size = New System.Drawing.Size(26, 15)
        Me.lblroomid.TabIndex = 5
        Me.lblroomid.Text = "Id ::"
        Me.lblroomid.Visible = False
        '
        'btnlist
        '
        Me.btnlist.AutoSize = True
        Me.btnlist.Font = New System.Drawing.Font("Microsoft Sans Serif", 10.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.btnlist.Location = New System.Drawing.Point(442, 357)
        Me.btnlist.Name = "btnlist"
        Me.btnlist.Size = New System.Drawing.Size(76, 31)
        Me.btnlist.TabIndex = 8
        Me.btnlist.Text = "List"
        Me.btnlist.UseVisualStyleBackColor = True
        '
        'TXTDIAGNOSIS
        '
        Me.TXTDIAGNOSIS.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.TXTDIAGNOSIS.Location = New System.Drawing.Point(131, 57)
        Me.TXTDIAGNOSIS.Name = "TXTDIAGNOSIS"
        Me.TXTDIAGNOSIS.Size = New System.Drawing.Size(341, 71)
        Me.TXTDIAGNOSIS.TabIndex = 9
        Me.TXTDIAGNOSIS.Text = ""
        '
        'TXTSTATION
        '
        Me.TXTSTATION.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.TXTSTATION.Location = New System.Drawing.Point(96, 32)
        Me.TXTSTATION.Name = "TXTSTATION"
        Me.TXTSTATION.Size = New System.Drawing.Size(152, 21)
        Me.TXTSTATION.TabIndex = 4
        '
        'txtdoctoexpert
        '
        Me.txtdoctoexpert.AutoSize = True
        Me.txtdoctoexpert.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtdoctoexpert.Location = New System.Drawing.Point(3, 0)
        Me.txtdoctoexpert.Name = "txtdoctoexpert"
        Me.txtdoctoexpert.Size = New System.Drawing.Size(86, 15)
        Me.txtdoctoexpert.TabIndex = 10
        Me.txtdoctoexpert.Text = "Dr. Experties ::"
        '
        'txtDrExperties
        '
        Me.txtDrExperties.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtDrExperties.FormattingEnabled = True
        Me.txtDrExperties.Location = New System.Drawing.Point(95, 3)
        Me.txtDrExperties.Name = "txtDrExperties"
        Me.txtDrExperties.Size = New System.Drawing.Size(226, 23)
        Me.txtDrExperties.TabIndex = 11
        '
        'txtPrice
        '
        Me.txtPrice.Location = New System.Drawing.Point(95, 59)
        Me.txtPrice.Name = "txtPrice"
        Me.txtPrice.Size = New System.Drawing.Size(100, 20)
        Me.txtPrice.TabIndex = 12
        '
        'Label7
        '
        Me.Label7.AutoSize = True
        Me.Label7.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label7.Location = New System.Drawing.Point(3, 56)
        Me.Label7.Name = "Label7"
        Me.Label7.Size = New System.Drawing.Size(86, 15)
        Me.Label7.TabIndex = 13
        Me.Label7.Text = "              Price ::"
        '
        'Panel1
        '
        Me.Panel1.Controls.Add(Me.FlowLayoutPanel1)
        Me.Panel1.Controls.Add(Me.txtROOM)
        Me.Panel1.Controls.Add(Me.Label1)
        Me.Panel1.Controls.Add(Me.TXTDIAGNOSIS)
        Me.Panel1.Controls.Add(Me.Label3)
        Me.Panel1.Controls.Add(Me.TXTBED)
        Me.Panel1.Controls.Add(Me.Label2)
        Me.Panel1.Location = New System.Drawing.Point(14, 112)
        Me.Panel1.Name = "Panel1"
        Me.Panel1.Size = New System.Drawing.Size(585, 222)
        Me.Panel1.TabIndex = 15
        '
        'FlowLayoutPanel1
        '
        Me.FlowLayoutPanel1.Controls.Add(Me.txtdoctoexpert)
        Me.FlowLayoutPanel1.Controls.Add(Me.txtDrExperties)
        Me.FlowLayoutPanel1.Controls.Add(Me.Label4)
        Me.FlowLayoutPanel1.Controls.Add(Me.TXTSTATION)
        Me.FlowLayoutPanel1.Controls.Add(Me.Label7)
        Me.FlowLayoutPanel1.Controls.Add(Me.txtPrice)
        Me.FlowLayoutPanel1.Controls.Add(Me.Label8)
        Me.FlowLayoutPanel1.Location = New System.Drawing.Point(37, 131)
        Me.FlowLayoutPanel1.Name = "FlowLayoutPanel1"
        Me.FlowLayoutPanel1.Size = New System.Drawing.Size(333, 88)
        Me.FlowLayoutPanel1.TabIndex = 16
        '
        'Label8
        '
        Me.Label8.AutoSize = True
        Me.Label8.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label8.Location = New System.Drawing.Point(201, 56)
        Me.Label8.Name = "Label8"
        Me.Label8.Size = New System.Drawing.Size(47, 15)
        Me.Label8.TabIndex = 14
        Me.Label8.Text = "per day"
        '
        'frmRoom
        '
        Me.AutoScaleDimensions = New System.Drawing.SizeF(6.0!, 13.0!)
        Me.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font
        Me.ClientSize = New System.Drawing.Size(611, 402)
        Me.Controls.Add(Me.Label6)
        Me.Controls.Add(Me.Panel1)
        Me.Controls.Add(Me.btnlist)
        Me.Controls.Add(Me.lblroomid)
        Me.Controls.Add(Me.CBOTYPE)
        Me.Controls.Add(Me.LBLTITLE)
        Me.Controls.Add(Me.BTNCLOSE)
        Me.Controls.Add(Me.BTNSAVE)
        Me.Controls.Add(Me.TXTROOMID)
        Me.Name = "frmRoom"
        Me.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen
        Me.Text = "Room"
        Me.Panel1.ResumeLayout(False)
        Me.Panel1.PerformLayout()
        Me.FlowLayoutPanel1.ResumeLayout(False)
        Me.FlowLayoutPanel1.PerformLayout()
        Me.ResumeLayout(False)
        Me.PerformLayout()

    End Sub
    Friend WithEvents Label1 As System.Windows.Forms.Label
    Friend WithEvents txtROOM As System.Windows.Forms.TextBox
    Friend WithEvents Label2 As System.Windows.Forms.Label
    Friend WithEvents TXTBED As System.Windows.Forms.TextBox
    Friend WithEvents Label3 As System.Windows.Forms.Label
    Friend WithEvents Label4 As System.Windows.Forms.Label
    Friend WithEvents BTNSAVE As System.Windows.Forms.Button
    Friend WithEvents BTNCLOSE As System.Windows.Forms.Button
    Friend WithEvents LBLTITLE As System.Windows.Forms.Label
    Friend WithEvents CBOTYPE As System.Windows.Forms.ComboBox
    Friend WithEvents Label6 As System.Windows.Forms.Label
    Friend WithEvents TXTROOMID As System.Windows.Forms.TextBox
    Friend WithEvents lblroomid As System.Windows.Forms.Label
    Friend WithEvents btnlist As System.Windows.Forms.Button
    Friend WithEvents TXTDIAGNOSIS As System.Windows.Forms.RichTextBox
    Friend WithEvents TXTSTATION As System.Windows.Forms.TextBox
    Friend WithEvents txtdoctoexpert As System.Windows.Forms.Label
    Friend WithEvents txtDrExperties As System.Windows.Forms.ComboBox
    Friend WithEvents txtPrice As System.Windows.Forms.TextBox
    Friend WithEvents Label7 As System.Windows.Forms.Label
    Friend WithEvents Panel1 As System.Windows.Forms.Panel
    Friend WithEvents Label8 As System.Windows.Forms.Label
    Friend WithEvents FlowLayoutPanel1 As System.Windows.Forms.FlowLayoutPanel
End Class
