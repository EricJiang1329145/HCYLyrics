#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
华晨宇歌词管理工具
用于添加、编辑、删除歌词文件
"""

import tkinter as tk
from tkinter import ttk, messagebox, filedialog
import os
import re

class LyricManager:
    def __init__(self, root):
        self.root = root
        self.root.title("华晨宇歌词管理工具")
        self.root.geometry("800x600")
        
        # 设置歌词目录
        self.lyrics_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "lyrics")
        if not os.path.exists(self.lyrics_dir):
            os.makedirs(self.lyrics_dir)
        
        # 创建主框架
        self.main_frame = ttk.Frame(self.root, padding="20")
        self.main_frame.pack(fill=tk.BOTH, expand=True)
        
        # 创建标签页
        self.notebook = ttk.Notebook(self.main_frame)
        self.notebook.pack(fill=tk.BOTH, expand=True)
        
        # 添加歌词标签页
        self.add_tab = ttk.Frame(self.notebook)
        self.notebook.add(self.add_tab, text="添加歌词")
        
        # 管理歌词标签页
        self.manage_tab = ttk.Frame(self.notebook)
        self.notebook.add(self.manage_tab, text="管理歌词")
        
        # 初始化添加歌词界面
        self.init_add_tab()
        
        # 初始化管理歌词界面
        self.init_manage_tab()
        
    def init_add_tab(self):
        """初始化添加歌词界面"""
        # 创建表单框架
        form_frame = ttk.Frame(self.add_tab, padding="10")
        form_frame.pack(fill=tk.BOTH, expand=True)
        
        # 歌曲标题
        ttk.Label(form_frame, text="歌曲标题:", font=("Arial", 12)).grid(row=0, column=0, sticky=tk.W, pady=10)
        self.title_var = tk.StringVar()
        self.title_entry = ttk.Entry(form_frame, textvariable=self.title_var, font=("Arial", 12), width=50)
        self.title_entry.grid(row=0, column=1, sticky=tk.W, pady=10)
        
        # 歌词内容
        ttk.Label(form_frame, text="歌词内容:", font=("Arial", 12)).grid(row=1, column=0, sticky=tk.NW, pady=10)
        self.lyrics_text = tk.Text(form_frame, font=("Arial", 12), width=50, height=20, wrap=tk.WORD)
        self.lyrics_text.grid(row=1, column=1, sticky=tk.NW, pady=10)
        
        # 滚动条
        scrollbar = ttk.Scrollbar(form_frame, orient=tk.VERTICAL, command=self.lyrics_text.yview)
        scrollbar.grid(row=1, column=2, sticky=tk.NS, pady=10)
        self.lyrics_text.config(yscrollcommand=scrollbar.set)
        
        # 按钮框架
        button_frame = ttk.Frame(form_frame)
        button_frame.grid(row=2, column=1, sticky=tk.E, pady=20)
        
        # 保存按钮
        ttk.Button(button_frame, text="保存歌词", command=self.save_lyric, style="TButton").pack(side=tk.LEFT, padx=10)
        
        # 清空按钮
        ttk.Button(button_frame, text="清空", command=self.clear_form, style="TButton").pack(side=tk.LEFT, padx=10)
        
    def init_manage_tab(self):
        """初始化管理歌词界面"""
        # 创建列表框架
        list_frame = ttk.Frame(self.manage_tab, padding="10")
        list_frame.pack(fill=tk.BOTH, expand=True)
        
        # 歌曲列表
        ttk.Label(list_frame, text="歌曲列表:", font=("Arial", 12)).pack(anchor=tk.W, pady=10)
        
        # 列表框
        self.song_listbox = tk.Listbox(list_frame, font=("Arial", 12), width=80, height=20)
        self.song_listbox.pack(fill=tk.BOTH, expand=True, pady=10)
        
        # 滚动条
        scrollbar = ttk.Scrollbar(list_frame, orient=tk.VERTICAL, command=self.song_listbox.yview)
        scrollbar.pack(side=tk.RIGHT, fill=tk.Y, pady=10)
        self.song_listbox.config(yscrollcommand=scrollbar.set)
        
        # 按钮框架
        button_frame = ttk.Frame(list_frame)
        button_frame.pack(fill=tk.X, pady=10)
        
        # 刷新按钮
        ttk.Button(button_frame, text="刷新列表", command=self.refresh_song_list, style="TButton").pack(side=tk.LEFT, padx=10)
        
        # 编辑按钮
        ttk.Button(button_frame, text="编辑歌词", command=self.edit_song, style="TButton").pack(side=tk.LEFT, padx=10)
        
        # 删除按钮
        ttk.Button(button_frame, text="删除歌词", command=self.delete_song, style="TButton").pack(side=tk.LEFT, padx=10)
        
        # 查看按钮
        ttk.Button(button_frame, text="查看歌词", command=self.view_song, style="TButton").pack(side=tk.LEFT, padx=10)
        
        # 初始刷新列表
        self.refresh_song_list()
        
    def save_lyric(self):
        """保存歌词"""
        title = self.title_var.get().strip()
        lyrics = self.lyrics_text.get(1.0, tk.END).strip()
        
        if not title:
            messagebox.showerror("错误", "请输入歌曲标题")
            return
        
        if not lyrics:
            messagebox.showerror("错误", "请输入歌词内容")
            return
        
        # 生成文件名（移除特殊字符）
        safe_title = re.sub(r'[\\/:*?"<>|]', '_', title)
        file_name = f"{safe_title}.txt"
        file_path = os.path.join(self.lyrics_dir, file_name)
        
        # 检查文件是否存在
        if os.path.exists(file_path):
            if not messagebox.askyesno("确认", "文件已存在，是否覆盖？"):
                return
        
        # 保存文件
        try:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(f"# {title}\n\n{lyrics}")
            messagebox.showinfo("成功", f"歌词已保存: {file_name}")
            self.clear_form()
            self.refresh_song_list()
        except Exception as e:
            messagebox.showerror("错误", f"保存失败: {str(e)}")
            
    def clear_form(self):
        """清空表单"""
        self.title_var.set("")
        self.lyrics_text.delete(1.0, tk.END)
        
    def refresh_song_list(self):
        """刷新歌曲列表"""
        self.song_listbox.delete(0, tk.END)
        
        try:
            files = [f for f in os.listdir(self.lyrics_dir) if f.endswith('.txt')]
            for file in sorted(files):
                # 提取歌曲标题（移除.txt后缀）
                title = file[:-4]
                self.song_listbox.insert(tk.END, title)
        except Exception as e:
            messagebox.showerror("错误", f"读取文件失败: {str(e)}")
            
    def edit_song(self):
        """编辑歌词"""
        selected_index = self.song_listbox.curselection()
        if not selected_index:
            messagebox.showinfo("提示", "请选择要编辑的歌曲")
            return
        
        title = self.song_listbox.get(selected_index[0])
        file_name = f"{title}.txt"
        file_path = os.path.join(self.lyrics_dir, file_name)
        
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # 提取标题和歌词
            if content.startswith('# '):
                lines = content.split('\n')
                song_title = lines[0][2:].strip()
                lyrics = '\n'.join(lines[2:]).strip()
            else:
                song_title = title
                lyrics = content.strip()
            
            # 切换到添加标签页并填充数据
            self.notebook.select(self.add_tab)
            self.title_var.set(song_title)
            self.lyrics_text.delete(1.0, tk.END)
            self.lyrics_text.insert(1.0, lyrics)
            
        except Exception as e:
            messagebox.showerror("错误", f"读取文件失败: {str(e)}")
            
    def delete_song(self):
        """删除歌词"""
        selected_index = self.song_listbox.curselection()
        if not selected_index:
            messagebox.showinfo("提示", "请选择要删除的歌曲")
            return
        
        title = self.song_listbox.get(selected_index[0])
        file_name = f"{title}.txt"
        file_path = os.path.join(self.lyrics_dir, file_name)
        
        if messagebox.askyesno("确认", f"确定要删除歌曲 '{title}' 吗？"):
            try:
                os.remove(file_path)
                messagebox.showinfo("成功", "歌曲已删除")
                self.refresh_song_list()
            except Exception as e:
                messagebox.showerror("错误", f"删除失败: {str(e)}")
                
    def view_song(self):
        """查看歌词"""
        selected_index = self.song_listbox.curselection()
        if not selected_index:
            messagebox.showinfo("提示", "请选择要查看的歌曲")
            return
        
        title = self.song_listbox.get(selected_index[0])
        file_name = f"{title}.txt"
        file_path = os.path.join(self.lyrics_dir, file_name)
        
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # 创建查看窗口
            view_window = tk.Toplevel(self.root)
            view_window.title(f"查看歌词: {title}")
            view_window.geometry("600x500")
            
            # 文本框
            text_widget = tk.Text(view_window, font=("Arial", 12), wrap=tk.WORD)
            text_widget.pack(fill=tk.BOTH, expand=True, padx=20, pady=20)
            text_widget.insert(1.0, content)
            text_widget.config(state=tk.DISABLED)
            
            # 滚动条
            scrollbar = ttk.Scrollbar(view_window, orient=tk.VERTICAL, command=text_widget.yview)
            scrollbar.pack(side=tk.RIGHT, fill=tk.Y)
            text_widget.config(yscrollcommand=scrollbar.set)
            
        except Exception as e:
            messagebox.showerror("错误", f"读取文件失败: {str(e)}")

if __name__ == "__main__":
    root = tk.Tk()
    app = LyricManager(root)
    root.mainloop()
